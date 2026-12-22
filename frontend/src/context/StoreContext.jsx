import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_CATEGORIES,
  INITIAL_CUSTOMERS,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
} from '../data/mockData';
import { shopApi } from '../services/api';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  // Navigation & Route State
  const [route, setRoute] = useState({ name: 'home', params: {} });

  // Catalog & Core Data
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [customers, setCustomers] = useState(INITIAL_CUSTOMERS);
  const [backendConnected, setBackendConnected] = useState(false);

  // Auth & Role State (Customer | Admin | Guest)
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('shopsphere_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Cart State (persisted in localStorage, starts empty for new visitors)
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('shopsphere_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('shopsphere_cart', JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  // Last placed order for Order Confirmation page
  const [lastOrder, setLastOrder] = useState(null);

  // Global search & catalog filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  // UI Notifications & Confirm Dialog
  const [toasts, setToasts] = useState([]);
  const [confirmDialog, setConfirmDialog] = useState(null);

  // Hydrate catalog from Spring Boot API on mount
  useEffect(() => {
    let cancelled = false;
    async function loadInitialData() {
      try {
        const [cats, prods] = await Promise.all([
          shopApi.categories.list(),
          shopApi.products.list(),
        ]);
        if (!cancelled && Array.isArray(cats) && Array.isArray(prods)) {
          setCategories(cats);
          setProducts(prods);
          setBackendConnected(true);
        }
      } catch {
        // Backend offline: stay on local mockData seamlessly
      }
    }
    loadInitialData();
    return () => {
      cancelled = true;
    };
  }, []);

  // Hydrate role-specific data when user logs in or reloads with JWT
  useEffect(() => {
    if (!user || !backendConnected) return;
    let cancelled = false;
    async function loadRoleData() {
      try {
        if (user.role === 'ADMIN') {
          const [allOrders, allCustomers] = await Promise.all([
            shopApi.orders.listAll(),
            shopApi.customers.listAll(),
          ]);
          if (!cancelled) {
            setOrders(allOrders);
            setCustomers(allCustomers);
          }
        } else {
          const myOrders = await shopApi.orders.listMine();
          if (!cancelled && Array.isArray(myOrders)) {
            setOrders(myOrders);
          }
        }
      } catch {
        // Keep local fallback
      }
    }
    loadRoleData();
    return () => {
      cancelled = true;
    };
  }, [user, backendConnected]);

  const notify = (message, tone = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  };

  const navigate = (name, params = {}) => {
    setRoute({ name, params });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCatalog = ({ categoryId = 'ALL', query = '' } = {}) => {
    setSelectedCategory(categoryId);
    setSearchQuery(query);
    navigate('catalog');
  };

  // Cart Helpers
  const cartDetailed = useMemo(() => {
    return cart
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return null;
        return {
          ...item,
          product,
          lineTotal: product.price * item.quantity,
        };
      })
      .filter(Boolean);
  }, [cart, products]);

  const cartCount = useMemo(
    () => cartDetailed.reduce((sum, item) => sum + item.quantity, 0),
    [cartDetailed]
  );

  const cartSubtotal = useMemo(
    () => cartDetailed.reduce((sum, item) => sum + item.lineTotal, 0),
    [cartDetailed]
  );

  const addToCart = (productId, qty = 1) => {
    const product = products.find((p) => p.id === productId);
    if (!product || product.stock <= 0) {
      notify('This product is currently out of stock.', 'danger');
      return;
    }
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === productId);
      const nextQty = (existing ? existing.quantity : 0) + qty;
      if (nextQty > product.stock) {
        notify(`Only ${product.stock} unit(s) available in stock.`, 'info');
        return prev.map((i) =>
          i.productId === productId ? { ...i, quantity: product.stock } : i
        );
      }
      if (existing) {
        return prev.map((i) =>
          i.productId === productId ? { ...i, quantity: nextQty } : i
        );
      }
      return [...prev, { productId, quantity: qty }];
    });
    notify(`Added "${product.name}" to your cart.`, 'success');
  };

  const updateCartQty = (productId, nextQty) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;
    if (nextQty <= 0) {
      removeFromCart(productId);
      return;
    }
    if (nextQty > product.stock) {
      notify(`Maximum available stock is ${product.stock}.`, 'info');
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.productId === productId ? { ...i, quantity: nextQty } : i))
    );
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
    notify('Item removed from cart.', 'info');
  };

  const clearCart = () => setCart([]);

  // Auth Actions (Spring Boot JWT with local fallback)
  const login = async ({ email, password, role = 'CUSTOMER' }) => {
    const targetEmail =
      role === 'ADMIN' ? email || 'admin@shopsphere.com' : email || 'maya.lin@example.com';
    const targetPass =
      password && password !== '••••••••••••'
        ? password
        : role === 'ADMIN'
        ? 'admin123'
        : 'password123';

    if (backendConnected) {
      try {
        const res = await shopApi.auth.login({ email: targetEmail, password: targetPass });
        localStorage.setItem('shopsphere_jwt', res.token);
        const loggedUser = {
          id: res.id,
          name: res.name,
          email: res.email,
          role: res.role,
          initials: res.initials,
        };
        localStorage.setItem('shopsphere_user', JSON.stringify(loggedUser));
        setUser(loggedUser);
        notify(
          res.role === 'ADMIN' ? 'Signed in as Store Admin.' : `Welcome back, ${res.name}!`,
          'success'
        );
        navigate(res.role === 'ADMIN' ? 'admin-overview' : 'home');
        return true;
      } catch (err) {
        return { error: err.message || 'Invalid email address or password.' };
      }
    }

    if (role === 'ADMIN') {
      const adminUser = {
        id: 'ADMIN-01',
        name: 'Shiv',
        email: targetEmail,
        role: 'ADMIN',
        initials: 'SH',
      };
      setUser(adminUser);
      notify('Signed in as Store Admin (Shiv).', 'success');
      navigate('admin-overview');
      return true;
    }

    const existing = customers.find(
      (c) => c.email.toLowerCase() === targetEmail.trim().toLowerCase()
    );
    if (existing && existing.status === 'Suspended') {
      return { error: 'This account has been suspended. Contact support.' };
    }
    const profile = existing || {
      id: `CUST-${customers.length + 101}`,
      name: targetEmail.split('@')[0].replace('.', ' '),
      email: targetEmail.trim(),
      registeredAt: 'Dec 18, 2026',
      ordersCount: 0,
      status: 'Active',
      phone: '(206) 555-0148',
      address: '742 Evergreen Terrace, Apt 4B, Seattle, WA 98101',
    };
    setUser({ ...profile, role: 'CUSTOMER' });
    notify(`Welcome back, ${profile.name}!`, 'success');
    navigate('home');
    return true;
  };

  const registerCustomer = async ({ name, email, password }) => {
    if (backendConnected) {
      try {
        const res = await shopApi.auth.register({
          name: name.trim(),
          email: email.trim(),
          password: password || 'password123',
        });
        localStorage.setItem('shopsphere_jwt', res.token);
        const newUser = {
          id: res.id,
          name: res.name,
          email: res.email,
          role: res.role,
          initials: res.initials,
        };
        localStorage.setItem('shopsphere_user', JSON.stringify(newUser));
        setUser(newUser);
        notify('Account created successfully!', 'success');
        return true;
      } catch (err) {
        return { error: err.message || 'Could not create account.' };
      }
    }

    const exists = customers.some(
      (c) => c.email.toLowerCase() === email.trim().toLowerCase()
    );
    if (exists) {
      return { error: 'An account with this email already exists.' };
    }
    const newCustomer = {
      id: `CUST-${customers.length + 101}`,
      name: name.trim(),
      email: email.trim(),
      registeredAt: 'Dec 18, 2026',
      ordersCount: 0,
      status: 'Active',
      phone: '',
      address: '',
    };
    setCustomers((prev) => [newCustomer, ...prev]);
    setUser({ ...newCustomer, role: 'CUSTOMER' });
    notify('Account created successfully!', 'success');
    return true;
  };

  const logout = () => {
    localStorage.removeItem('shopsphere_jwt');
    localStorage.removeItem('shopsphere_user');
    setUser(null);
    setOrders([]);
    notify('You have been signed out.', 'info');
    navigate('home');
  };

  // Checkout & Orders
  const placeOrder = async ({ address, paymentMethod }) => {
    if (backendConnected && localStorage.getItem('shopsphere_jwt')) {
      try {
        const created = await shopApi.orders.placeOrder({
          address,
          paymentMethod,
          items: cartDetailed.map((i) => ({
            productId: i.product.id,
            quantity: i.quantity,
          })),
        });
        const refreshedProds = await shopApi.products.list();
        setProducts(refreshedProds);
        setOrders((prev) => [created, ...prev]);
        setLastOrder(created);
        clearCart();
        notify(`Order ${created.id} placed successfully!`, 'success');
        navigate('order-confirmation');
        return;
      } catch (err) {
        notify(err.message || 'Failed to place order.', 'danger');
        return;
      }
    }

    const subtotal = cartSubtotal;
    const tax = Number((subtotal * 0.08).toFixed(2));
    const shipping = subtotal >= 100 || subtotal === 0 ? 0 : 12;
    const total = Number((subtotal + tax + shipping).toFixed(2));
    const orderNum = 8585 + orders.length;
    const newOrder = {
      id: `#ORD-${orderNum}`,
      customerId: user?.id || 'CUST-101',
      customerName: address.fullName,
      customerEmail: user?.email || 'maya.lin@example.com',
      date: 'Dec 18, 2026',
      status: 'Processing',
      paymentMethod:
        paymentMethod === 'card'
          ? 'Visa ending in 4242 (Simulated)'
          : 'Cash on Delivery',
      address,
      items: cartDetailed.map((i) => ({
        productId: i.product.id,
        name: i.product.name,
        price: i.product.price,
        quantity: i.quantity,
        image: i.product.image,
      })),
      subtotal,
      tax,
      shipping,
      total,
    };

    setProducts((prev) =>
      prev.map((p) => {
        const bought = cartDetailed.find((i) => i.product.id === p.id);
        if (!bought) return p;
        const nextStock = Math.max(0, p.stock - bought.quantity);
        return {
          ...p,
          stock: nextStock,
          status: nextStock === 0 ? 'OUT_OF_STOCK' : 'ACTIVE',
        };
      })
    );

    setOrders((prev) => [newOrder, ...prev]);
    setLastOrder(newOrder);
    clearCart();
    notify(`Order ${newOrder.id} placed successfully!`, 'success');
    navigate('order-confirmation');
  };

  const cancelOrder = async (orderId) => {
    if (backendConnected && localStorage.getItem('shopsphere_jwt')) {
      try {
        const updated = await shopApi.orders.cancel(orderId);
        setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)));
        notify(`Order ${orderId} has been cancelled.`, 'info');
        return;
      } catch (err) {
        notify(err.message || 'Could not cancel order.', 'danger');
        return;
      }
    }
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: 'Cancelled' } : o))
    );
    notify(`Order ${orderId} has been cancelled.`, 'info');
  };

  // Admin Mutations
  const saveProduct = async (productData) => {
    if (backendConnected && localStorage.getItem('shopsphere_jwt')) {
      try {
        const payload = {
          name: productData.name,
          sku: productData.sku,
          categoryId: Number(productData.categoryId),
          price: Number(productData.price),
          stock: Number(productData.stock),
          description: productData.description,
          image: productData.image,
        };
        const saved = productData.id
          ? await shopApi.products.update(productData.id, payload)
          : await shopApi.products.create(payload);
        setProducts((prev) =>
          productData.id
            ? prev.map((p) => (p.id === saved.id ? saved : p))
            : [saved, ...prev]
        );
        notify(
          productData.id ? `Updated "${saved.name}".` : `Added "${saved.name}" to catalog.`,
          'success'
        );
        return;
      } catch (err) {
        notify(err.message || 'Failed to save product.', 'danger');
        return;
      }
    }

    const category = categories.find((c) => String(c.id) === String(productData.categoryId));
    const computedStatus =
      Number(productData.stock) <= 0 ? 'OUT_OF_STOCK' : productData.status || 'ACTIVE';

    if (productData.id) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === productData.id
            ? {
                ...p,
                ...productData,
                categoryName: category?.name || p.categoryName,
                price: Number(productData.price),
                stock: Number(productData.stock),
                status: computedStatus,
              }
            : p
        )
      );
      notify(`Updated "${productData.name}".`, 'success');
    } else {
      const nextId = Math.max(0, ...products.map((p) => p.id)) + 1;
      const newProd = {
        id: nextId,
        sku: productData.sku || `SS-PRD-${nextId + 100}`,
        name: productData.name,
        categoryId: productData.categoryId,
        categoryName: category?.name || 'General',
        price: Number(productData.price),
        compareAtPrice: productData.compareAtPrice ? Number(productData.compareAtPrice) : null,
        rating: 4.8,
        reviewCount: 1,
        stock: Number(productData.stock),
        popularity: 80,
        featured: Boolean(productData.featured),
        bestSeller: false,
        specialOffer: false,
        status: computedStatus,
        image: productData.image || '/images/headphones.jpg',
        gallery: [productData.image || '/images/headphones.jpg'],
        description:
          productData.description ||
          'Precision-crafted hardware designed for everyday reliability.',
        specs: [{ label: 'SKU', value: productData.sku || `SS-PRD-${nextId + 100}` }],
      };
      setProducts((prev) => [newProd, ...prev]);
      notify(`Added "${newProd.name}" to catalog.`, 'success');
    }
  };

  const deleteProduct = (productId) => {
    const prod = products.find((p) => p.id === productId);
    setConfirmDialog({
      title: 'Delete Product',
      message: `Are you sure you want to permanently remove "${prod?.name}" from the catalog? This action cannot be undone.`,
      confirmLabel: 'Delete Product',
      tone: 'danger',
      onConfirm: async () => {
        if (backendConnected && localStorage.getItem('shopsphere_jwt')) {
          try {
            await shopApi.products.remove(productId);
          } catch (err) {
            notify(err.message || 'Could not delete product.', 'danger');
            setConfirmDialog(null);
            return;
          }
        }
        setProducts((prev) => prev.filter((p) => p.id !== productId));
        setCart((prev) => prev.filter((i) => i.productId !== productId));
        notify(`Deleted "${prod?.name}".`, 'info');
        setConfirmDialog(null);
      },
    });
  };

  const saveCategory = async (catData) => {
    if (backendConnected && localStorage.getItem('shopsphere_jwt')) {
      try {
        const saved = catData.id
          ? await shopApi.categories.update(catData.id, catData)
          : await shopApi.categories.create(catData);
        setCategories((prev) =>
          catData.id ? prev.map((c) => (c.id === saved.id ? saved : c)) : [...prev, saved]
        );
        notify(`Category "${saved.name}" saved.`, 'success');
        return;
      } catch (err) {
        notify(err.message || 'Could not save category.', 'danger');
        return;
      }
    }

    if (catData.id) {
      setCategories((prev) =>
        prev.map((c) => (c.id === catData.id ? { ...c, ...catData } : c))
      );
      setProducts((prev) =>
        prev.map((p) =>
          p.categoryId === catData.id ? { ...p, categoryName: catData.name } : p
        )
      );
      notify(`Category "${catData.name}" updated.`, 'success');
    } else {
      const id = `cat-${Date.now()}`;
      setCategories((prev) => [
        ...prev,
        {
          id,
          name: catData.name,
          slug: catData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          description: catData.description || 'Curated product collection.',
          icon: catData.icon || 'tag',
        },
      ]);
      notify(`Category "${catData.name}" created.`, 'success');
    }
  };

  const deleteCategory = (categoryId) => {
    const cat = categories.find((c) => c.id === categoryId);
    setConfirmDialog({
      title: 'Delete Category',
      message: `Delete "${cat?.name}"? Products in this category will remain listed under General.`,
      confirmLabel: 'Delete Category',
      tone: 'danger',
      onConfirm: async () => {
        if (backendConnected && localStorage.getItem('shopsphere_jwt')) {
          try {
            await shopApi.categories.remove(categoryId);
          } catch (err) {
            notify(err.message || 'Cannot delete category with active products.', 'danger');
            setConfirmDialog(null);
            return;
          }
        }
        setCategories((prev) => prev.filter((c) => c.id !== categoryId));
        notify(`Category "${cat?.name}" deleted.`, 'info');
        setConfirmDialog(null);
      },
    });
  };

  const updateOrderStatus = async (orderId, status) => {
    if (backendConnected && localStorage.getItem('shopsphere_jwt')) {
      try {
        const updated = await shopApi.orders.updateStatus(orderId, status);
        setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)));
        notify(`Order ${orderId} marked as ${status}.`, 'success');
        return;
      } catch (err) {
        notify(err.message || 'Could not update order status.', 'danger');
        return;
      }
    }
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
    notify(`Order ${orderId} marked as ${status}.`, 'success');
  };

  const updateInventory = async (productId, nextStock) => {
    const qty = Math.max(0, Number(nextStock));
    if (backendConnected && localStorage.getItem('shopsphere_jwt')) {
      try {
        const updated = await shopApi.products.updateStock(productId, qty);
        setProducts((prev) => prev.map((p) => (p.id === productId ? updated : p)));
        notify('Inventory stock level saved.', 'success');
        return;
      } catch (err) {
        notify(err.message || 'Could not update inventory.', 'danger');
        return;
      }
    }
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId
          ? { ...p, stock: qty, status: qty === 0 ? 'OUT_OF_STOCK' : 'ACTIVE' }
          : p
      )
    );
    notify('Inventory stock level saved.', 'success');
  };

  const toggleCustomerStatus = async (customerId) => {
    const target = customers.find((c) => c.id === customerId);
    const nextStatus = target?.status === 'Active' ? 'Suspended' : 'Active';
    if (backendConnected && localStorage.getItem('shopsphere_jwt') && target?.numericId) {
      try {
        const updated = await shopApi.customers.toggleStatus(target.numericId, nextStatus);
        setCustomers((prev) => prev.map((c) => (c.id === customerId ? updated : c)));
        notify('Customer account status updated.', 'info');
        return;
      } catch (err) {
        notify(err.message || 'Could not update customer status.', 'danger');
        return;
      }
    }
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === customerId
          ? { ...c, status: c.status === 'Active' ? 'Suspended' : 'Active' }
          : c
      )
    );
    notify('Customer account status updated.', 'info');
  };

  const value = {
    route,
    navigate,
    openCatalog,
    categories,
    products,
    orders,
    customers,
    backendConnected,
    user,
    setUser,
    cart,
    cartDetailed,
    cartCount,
    cartSubtotal,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    lastOrder,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    toasts,
    notify,
    confirmDialog,
    setConfirmDialog,
    login,
    registerCustomer,
    logout,
    placeOrder,
    cancelOrder,
    saveProduct,
    deleteProduct,
    saveCategory,
    deleteCategory,
    updateOrderStatus,
    updateInventory,
    toggleCustomerStatus,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
