/* ShopSphere Zero-Build Interactive Application
   Mirrors the React frontend architecture and supports all 9 Customer pages,
   6 Admin Dashboard pages, modals, toasts, confirmation dialogs, and UI states. */

(function () {
  const ICONS = {
    bag: '<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    cart: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    headphones: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',
    watch: '<circle cx="12" cy="12" r="7"/><polyline points="12 9 12 12 13.5 13.5"/><path d="M16.51 17.35l-.35 3.83a2 2 0 0 1-2 1.82H9.83a2 2 0 0 1-2-1.82l-.35-3.83m.01-10.7l.35-3.83A2 2 0 0 1 9.83 1h4.35a2 2 0 0 1 2 1.82l.35 3.83"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    menu: '<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    alert: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
    layout: '<rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/>',
    box: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
    tag: '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',
    receipt: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    'arrow-left': '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
    'arrow-right': '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    card: '<rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/>',
    truck: '<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
  };

  function icon(name, size = 18, fill = false) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill ? 'currentColor' : 'none'}" stroke="${fill ? 'none' : 'currentColor'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function badge(status) {
    const s = String(status || '').toLowerCase();
    let tone = 'neutral';
    if (['in stock', 'active', 'healthy', 'delivered', 'paid'].includes(s)) tone = 'success';
    else if (['low stock', 'processing', 'pending'].includes(s)) tone = 'warning';
    else if (['out of stock', 'out_of_stock', 'suspended', 'cancelled'].includes(s)) tone = 'danger';
    else if (['shipped', 'info'].includes(s)) tone = 'info';
    const label = status === 'OUT_OF_STOCK' ? 'Out of Stock' : status === 'ACTIVE' ? 'Active' : status;
    return `<span class="badge badge-${tone}">${esc(label)}</span>`;
  }

  const state = {
    route: { name: 'home', params: {} },
    mobileMenuOpen: false,
    adminMobileOpen: false,
    user: null,
    searchQuery: '',
    selectedCategory: 'ALL',
    priceRange: 'ALL',
    inStockOnly: false,
    sortBy: 'popularity',
    page: 1,
    previewLoading: false,
    previewEmptyCart: false,
    pdpThumbIdx: 0,
    pdpQty: 1,
    authMsg: null,
    regErrors: {},
    regSuccess: false,
    regForm: { fullName: '', email: '', password: '', confirmPassword: '' },
    loginForm: { email: 'maya.lin@example.com', password: 'password123', remember: true },
    checkoutAddress: {
      fullName: 'Maya Lin',
      street: '742 Evergreen Terrace, Apt 4B',
      city: 'Seattle',
      postalCode: '98101',
      phone: '(206) 555-0148',
    },
    checkoutPayment: 'card',
    checkoutErrors: {},
    checkoutBannerError: '',
    modal: null,
    confirmDialog: null,
    toasts: [],
    categories: [
      { id: 'cat-audio', name: 'Audio & Headphones', slug: 'audio-headphones', description: 'Wireless headphones, studio monitors, and smart speakers.', icon: 'headphones' },
      { id: 'cat-smartwatches', name: 'Smartwatches', slug: 'smartwatches', description: 'Fitness wearables, titanium watches, and bands.', icon: 'watch' },
      { id: 'cat-workspace', name: 'Workspace & Desk', slug: 'workspace-desk', description: 'Mechanical keyboards, LED desk lamps, and smart mugs.', icon: 'monitor' },
      { id: 'cat-travel', name: 'Bags & Travel', slug: 'bags-travel', description: 'Commuter laptop backpacks and weatherproof carry.', icon: 'briefcase' },
    ],
    products: [
      {
        id: 1, sku: 'SS-AUD-101', name: 'Studio Wireless ANC Headphones', categoryId: 'cat-audio', categoryName: 'Audio & Headphones',
        price: 249.0, compareAtPrice: 299.0, rating: 4.8, reviewCount: 214, stock: 24, popularity: 98, featured: true, bestSeller: false, specialOffer: true, status: 'ACTIVE',
        image: './images/headphones.jpg',
        gallery: ['./images/headphones.jpg', './images/hero-banner.jpg', './images/speaker.jpg', './images/headphones.jpg'],
        description: 'Engineered with hybrid active noise cancellation, 40mm custom dynamic drivers, and up to 45 hours of battery life. Memory-foam ear cushions and a brushed aluminum headband keep all-day listening effortless.',
        specs: [{ label: 'Driver Size', value: '40mm Dynamic Neodymium' }, { label: 'Battery Life', value: 'Up to 45 hours (ANC on)' }, { label: 'Connectivity', value: 'Bluetooth 5.3, USB-C, 3.5mm' }, { label: 'Weight', value: '254 g' }],
      },
      {
        id: 2, sku: 'SS-WRB-104', name: 'ChronoFit Titanium Smartwatch', categoryId: 'cat-smartwatches', categoryName: 'Smartwatches',
        price: 329.0, compareAtPrice: null, rating: 4.7, reviewCount: 168, stock: 6, popularity: 94, featured: true, bestSeller: false, specialOffer: false, status: 'ACTIVE',
        image: './images/smartwatch.svg',
        gallery: ['./images/smartwatch.svg', './images/headphones.jpg', './images/smartwatch.svg', './images/backpack.jpg'],
        description: 'Grade-5 brushed titanium case paired with a crisp sapphire AMOLED display, dual-band GPS, continuous heart-rate telemetry, and 7-day battery endurance.',
        specs: [{ label: 'Case Material', value: 'Grade-5 Brushed Titanium' }, { label: 'Display', value: '1.43" Sapphire AMOLED' }, { label: 'Water Resistance', value: '5 ATM / 50 Meters' }, { label: 'Battery Endurance', value: 'Up to 7 days' }],
      },
      {
        id: 3, sku: 'SS-WRK-212', name: 'Tactile Pro 75% Mechanical Keyboard', categoryId: 'cat-workspace', categoryName: 'Workspace & Desk',
        price: 159.0, compareAtPrice: 189.0, rating: 4.9, reviewCount: 342, stock: 4, popularity: 96, featured: true, bestSeller: false, specialOffer: true, status: 'ACTIVE',
        image: './images/keyboard.svg',
        gallery: ['./images/keyboard.svg', './images/lamp.jpg', './images/mug.svg', './images/keyboard.svg'],
        description: 'Gasket-mounted 75% wireless mechanical keyboard with CNC aluminum chassis, double-shot PBT keycaps, hot-swappable tactile switches, and tri-mode connectivity.',
        specs: [{ label: 'Layout', value: '75% Compact (84 Keys)' }, { label: 'Keycaps', value: 'Double-shot Matte PBT' }, { label: 'Connectivity', value: '2.4GHz, Bluetooth 5.1, USB-C' }, { label: 'Battery', value: '4000 mAh Rechargeable' }],
      },
      {
        id: 4, sku: 'SS-TRV-188', name: 'Metro Commuter 22L Laptop Backpack', categoryId: 'cat-travel', categoryName: 'Bags & Travel',
        price: 118.0, compareAtPrice: null, rating: 4.6, reviewCount: 95, stock: 19, popularity: 88, featured: true, bestSeller: false, specialOffer: false, status: 'ACTIVE',
        image: './images/backpack.jpg',
        gallery: ['./images/backpack.jpg', './images/hero-banner.jpg', './images/backpack.jpg', './images/camera.jpg'],
        description: 'Weather-sealed 840D ballistic nylon commuter pack with suspended 16-inch laptop sleeve, quick-access passport pocket, and breathable contoured back panel.',
        specs: [{ label: 'Capacity', value: '22 Liters' }, { label: 'Laptop Sleeve', value: 'Fits up to 16" MacBook Pro' }, { label: 'Shell Material', value: '840D Water-Resistant Nylon' }, { label: 'Weight', value: '1.05 kg' }],
      },
      {
        id: 5, sku: 'SS-AUD-205', name: 'EchoWeave 360 Smart Speaker', categoryId: 'cat-audio', categoryName: 'Audio & Headphones',
        price: 129.0, compareAtPrice: null, rating: 4.8, reviewCount: 412, stock: 31, popularity: 95, featured: false, bestSeller: true, specialOffer: false, status: 'ACTIVE',
        image: './images/speaker.jpg',
        gallery: ['./images/speaker.jpg', './images/headphones.jpg', './images/speaker.jpg', './images/lamp.jpg'],
        description: 'Omnidirectional acoustic wave guide fills medium-to-large rooms with balanced bass and crisp vocals. Built with far-field microphones and AirPlay 2 support.',
        specs: [{ label: 'Audio Architecture', value: '360° Woofer + Dual Tweeters' }, { label: 'Wireless', value: 'Wi-Fi 6, Bluetooth 5.2, AirPlay 2' }, { label: 'Finish', value: 'Acoustic Charcoal Knit & Aluminum' }, { label: 'Dimensions', value: '168 × 104 mm' }],
      },
      {
        id: 6, sku: 'SS-WRK-118', name: 'LumenArc LED Desk Lamp', categoryId: 'cat-workspace', categoryName: 'Workspace & Desk',
        price: 94.0, compareAtPrice: 115.0, rating: 4.9, reviewCount: 189, stock: 15, popularity: 91, featured: false, bestSeller: true, specialOffer: true, status: 'ACTIVE',
        image: './images/lamp.jpg',
        gallery: ['./images/lamp.jpg', './images/keyboard.svg', './images/mug.svg', './images/lamp.jpg'],
        description: 'Precision-balanced articulated task lamp with CRI 97+ glare-free optics, touch dimming, adjustable 2700K–5600K color temperature, and integrated USB-C port.',
        specs: [{ label: 'Color Accuracy', value: 'CRI 97+ Full Spectrum' }, { label: 'Color Temperature', value: '2700K – 5600K Stepless' }, { label: 'Material', value: 'Anodized Aluminum & Steel Base' }, { label: 'Power Output', value: '12W LED + 15W USB-C Port' }],
      },
      {
        id: 7, sku: 'SS-WRK-301', name: 'ThermalKeep Smart Ceramic Mug', categoryId: 'cat-workspace', categoryName: 'Workspace & Desk',
        price: 78.0, compareAtPrice: null, rating: 4.7, reviewCount: 276, stock: 28, popularity: 89, featured: false, bestSeller: true, specialOffer: false, status: 'ACTIVE',
        image: './images/mug.svg',
        gallery: ['./images/mug.svg', './images/lamp.jpg', './images/keyboard.svg', './images/mug.svg'],
        description: 'Matte ceramic-coated stainless mug that holds your coffee or tea between 120°F and 145°F for up to 90 minutes on battery or all day on its charging coaster.',
        specs: [{ label: 'Capacity', value: '12 oz (355 ml)' }, { label: 'Temp Range', value: '120°F – 145°F' }, { label: 'Battery Runtime', value: '90 minutes off-coaster' }, { label: 'Rating', value: 'IPX7 Hand-Wash Safe' }],
      },
      {
        id: 8, sku: 'SS-CAM-901', name: 'Aperture M10 Mirrorless Camera', categoryId: 'cat-audio', categoryName: 'Audio & Headphones',
        price: 899.0, compareAtPrice: null, rating: 4.9, reviewCount: 84, stock: 0, popularity: 86, featured: false, bestSeller: true, specialOffer: false, status: 'OUT_OF_STOCK',
        image: './images/camera.jpg',
        gallery: ['./images/camera.jpg', './images/backpack.jpg', './images/camera.jpg', './images/hero-banner.jpg'],
        description: 'Compact 26MP APS-C mirrorless camera with 5-axis in-body stabilization, 4K60 10-bit video capture, and tactile magnesium-alloy exposure dials.',
        specs: [{ label: 'Sensor', value: '26.1 MP APS-C BSI CMOS' }, { label: 'Stabilization', value: '5-Axis IBIS (6.5 Stops)' }, { label: 'Video', value: '4K 60fps 10-bit 4:2:2' }, { label: 'Included Lens', value: '23mm f/2 Prime' }],
      },
    ],
    customers: [
      { id: 'CUST-101', name: 'Maya Lin', email: 'maya.lin@example.com', registeredAt: 'Oct 12, 2026', ordersCount: 6, status: 'Active', phone: '(206) 555-0148', address: '742 Evergreen Terrace, Apt 4B, Seattle, WA 98101' },
      { id: 'CUST-102', name: 'Elena Rostova', email: 'elena.r@example.com', registeredAt: 'Nov 03, 2026', ordersCount: 3, status: 'Active', phone: '(415) 555-0192', address: '214 Market Street, Suite 9, San Francisco, CA 94105' },
      { id: 'CUST-103', name: 'Marcus Vance', email: 'm.vance@example.com', registeredAt: 'Aug 21, 2026', ordersCount: 1, status: 'Suspended', phone: '(312) 555-0174', address: '455 W Adams St, Chicago, IL 60606' },
    ],
    orders: [
      {
        id: '#ORD-8584', customerName: 'Maya Lin', customerEmail: 'maya.lin@example.com', date: 'Dec 18, 2026', status: 'Processing',
        paymentMethod: 'Visa ending in 4242 (Simulated)',
        address: { fullName: 'Maya Lin', street: '742 Evergreen Terrace, Apt 4B', city: 'Seattle', postalCode: '98101', phone: '(206) 555-0148' },
        items: [
          { productId: 1, name: 'Studio Wireless ANC Headphones', price: 249.0, quantity: 1 },
          { productId: 3, name: 'Tactile Pro 75% Mechanical Keyboard', price: 159.0, quantity: 1 },
          { productId: 4, name: 'Metro Commuter 22L Laptop Backpack', price: 118.0, quantity: 1 },
        ],
        subtotal: 526.0, tax: 42.08, shipping: 0, total: 568.08,
      },
      {
        id: '#ORD-8583', customerName: 'Elena Rostova', customerEmail: 'elena.r@example.com', date: 'Dec 17, 2026', status: 'Shipped',
        paymentMethod: 'Credit / Debit Card (Demo)',
        address: { fullName: 'Elena Rostova', street: '214 Market Street, Suite 9', city: 'San Francisco', postalCode: '94105', phone: '(415) 555-0192' },
        items: [{ productId: 1, name: 'Studio Wireless ANC Headphones', price: 249.0, quantity: 1 }],
        subtotal: 249.0, tax: 0, shipping: 0, total: 249.0,
      },
      {
        id: '#ORD-8582', customerName: 'Marcus Vance', customerEmail: 'm.vance@example.com', date: 'Dec 16, 2026', status: 'Delivered',
        paymentMethod: 'Cash on Delivery',
        address: { fullName: 'Marcus Vance', street: '455 W Adams St', city: 'Chicago', postalCode: '60606', phone: '(312) 555-0174' },
        items: [{ productId: 5, name: 'EchoWeave 360 Smart Speaker', price: 129.0, quantity: 1 }],
        subtotal: 129.0, tax: 0, shipping: 0, total: 129.0,
      },
    ],
    cart: [
      { productId: 1, quantity: 1 },
      { productId: 3, quantity: 1 },
      { productId: 4, quantity: 1 },
    ],
    lastOrder: null,
    monthlySales: [
      { month: 'Jul', revenue: 14200 },
      { month: 'Aug', revenue: 18400 },
      { month: 'Sep', revenue: 21800 },
      { month: 'Oct', revenue: 19600 },
      { month: 'Nov', revenue: 29200, highlight: true },
      { month: 'Dec', revenue: 25250 },
    ],
  };
  state.lastOrder = state.orders[0];

  function notify(message, tone = 'success') {
    const id = Date.now() + Math.random();
    state.toasts.push({ id, message, tone });
    render();
    setTimeout(() => {
      state.toasts = state.toasts.filter((t) => t.id !== id);
      render();
    }, 3200);
  }

  function navigate(name, params = {}) {
    state.route = { name, params };
    state.mobileMenuOpen = false;
    state.adminMobileOpen = false;
    if (name === 'product-details') {
      state.pdpThumbIdx = 0;
      state.pdpQty = 1;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    render();
  }

  function openCatalog(categoryId = 'ALL', query = '') {
    state.selectedCategory = categoryId;
    if (query !== null) state.searchQuery = query;
    state.page = 1;
    navigate('catalog');
  }

  function cartDetailed() {
    return state.cart
      .map((item) => {
        const product = state.products.find((p) => p.id === item.productId);
        return product ? { ...item, product, lineTotal: product.price * item.quantity } : null;
      })
      .filter(Boolean);
  }

  function cartCount() {
    return cartDetailed().reduce((s, i) => s + i.quantity, 0);
  }

  function cartSubtotal() {
    return cartDetailed().reduce((s, i) => s + i.lineTotal, 0);
  }

  function addToCart(productId, qty = 1) {
    const p = state.products.find((x) => x.id === productId);
    if (!p || p.stock <= 0) return notify('This product is currently out of stock.', 'danger');
    const existing = state.cart.find((i) => i.productId === productId);
    const nextQty = (existing ? existing.quantity : 0) + qty;
    if (nextQty > p.stock) {
      if (existing) existing.quantity = p.stock;
      else state.cart.push({ productId, quantity: p.stock });
      return notify(`Only ${p.stock} unit(s) available in stock.`, 'info');
    }
    if (existing) existing.quantity = nextQty;
    else state.cart.push({ productId, quantity: qty });
    notify(`Added "${p.name}" to your cart.`, 'success');
  }

  function renderProductCard(p) {
    const isOut = p.stock <= 0;
    const stockLabel = isOut ? 'Out of Stock' : p.stock <= 6 ? 'Low Stock' : 'In Stock';
    const discountPct = p.compareAtPrice && p.compareAtPrice > p.price ? Math.round(((p.compareAtPrice - p.price) / p.compareAtPrice) * 100) : null;
    return `
      <article class="product-card">
        <div class="product-thumb" data-action="view-product" data-id="${p.id}">
          <img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" />
          ${discountPct ? `<span class="product-discount-tag">Save ${discountPct}%</span>` : ''}
        </div>
        <div class="product-body">
          <span class="product-category-label">${esc(p.categoryName)}</span>
          <h3 class="product-title" data-action="view-product" data-id="${p.id}">${esc(p.name)}</h3>
          <div class="product-rating">
            <span class="stars-row">${icon('star', 13, true)}</span>
            <strong>${p.rating.toFixed(1)}</strong>
            <span style="color:var(--text-light)">(${p.reviewCount})</span>
          </div>
          <div class="product-price-row">
            <div>
              <span class="product-price">$${p.price.toFixed(2)}</span>
              ${p.compareAtPrice ? `<span class="product-compare-price">$${p.compareAtPrice.toFixed(2)}</span>` : ''}
            </div>
            ${badge(stockLabel)}
          </div>
          <button type="button" class="btn ${isOut ? 'btn-secondary' : 'btn-primary'} btn-block" style="margin-top:8px" ${isOut ? 'disabled' : ''} data-action="add-cart" data-id="${p.id}">
            ${isOut ? 'Out of Stock' : `${icon('cart', 15)} Add to Cart`}
          </button>
        </div>
      </article>
    `;
  }

  function renderHeader() {
    const count = cartCount();
    return `
      <header class="site-header">
        <div class="header-main">
          <div class="container header-main-inner">
            <button type="button" class="brand-logo" data-nav="home">
              <span class="brand-mark">${icon('bag', 18)}</span>
              <span>ShopSphere</span>
            </button>
            <div class="header-search">
              <form class="search-form" data-form="header-search">
                ${icon('search', 16)}
                <input type="search" id="header-search-input" value="${esc(state.searchQuery)}" placeholder="Search headphones, smartwatches, workspace gear..." />
                <button type="submit" class="btn btn-primary btn-sm">Search</button>
              </form>
            </div>
            <div class="header-actions">
              <button type="button" class="header-btn header-btn--pill header-btn--desktop" data-action="admin-portal">
                ${icon('shield', 15)}<span>Admin</span>
              </button>
              ${state.user ? `
                <button type="button" class="header-btn header-btn--desktop" data-nav="my-orders">${icon('user', 15)}<span>${esc(state.user.name)}</span></button>
                <button type="button" class="header-btn header-btn--desktop" data-action="logout">Sign Out</button>
              ` : `
                <button type="button" class="header-btn header-btn--desktop" data-nav="login">${icon('user', 15)}<span>Sign In</span></button>
                <button type="button" class="header-btn header-btn--solid header-btn--desktop" data-nav="register">Register</button>
              `}
              <button type="button" class="header-btn header-btn--desktop" data-nav="my-orders">My Orders</button>
              <button type="button" class="cart-btn" data-nav="cart" aria-label="Shopping Cart">
                ${icon('cart', 17)}<span class="cart-badge">${count}</span>
              </button>
              <button type="button" class="mobile-menu-toggle" data-action="toggle-mobile-menu" aria-label="Toggle Menu">
                ${icon(state.mobileMenuOpen ? 'x' : 'menu', 19)}
              </button>
            </div>
          </div>
        </div>
        <nav class="header-subnav">
          <div class="container subnav-inner">
            <button type="button" class="subnav-link ${state.route.name === 'catalog' && state.selectedCategory === 'ALL' ? 'is-active' : ''}" data-cat="ALL">All Products</button>
            ${state.categories.map((c) => `<button type="button" class="subnav-link ${state.route.name === 'catalog' && state.selectedCategory === c.id ? 'is-active' : ''}" data-cat="${c.id}">${esc(c.name)}</button>`).join('')}
            <button type="button" class="subnav-link ${state.route.name === 'catalog' && state.selectedCategory === 'SPECIAL_OFFERS' ? 'is-active' : ''}" data-cat="SPECIAL_OFFERS">Special Offers</button>
          </div>
        </nav>
        <div class="mobile-drawer ${state.mobileMenuOpen ? 'is-open' : ''}">
          <form class="search-form" data-form="mobile-search">
            ${icon('search', 16)}
            <input type="search" id="mobile-search-input" value="${esc(state.searchQuery)}" placeholder="Search products..." />
            <button type="submit" class="btn btn-primary btn-sm">Go</button>
          </form>
          <div class="mobile-drawer-links">
            <button type="button" class="header-btn" data-cat="ALL">All Products</button>
            ${state.categories.map((c) => `<button type="button" class="header-btn" data-cat="${c.id}">${esc(c.name)}</button>`).join('')}
            <button type="button" class="header-btn" data-nav="my-orders">My Orders</button>
            <button type="button" class="header-btn" data-nav="login">Sign In / Register</button>
            <button type="button" class="header-btn header-btn--pill" data-action="admin-portal">${icon('shield', 15)}<span>Switch to Admin Portal</span></button>
          </div>
        </div>
      </header>
    `;
  }

  function renderFooter() {
    return `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-col">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">
                <span class="brand-mark brand-mark--navy">${icon('bag', 17)}</span>
                <strong style="font-size:17px;color:var(--navy-900)">ShopSphere</strong>
              </div>
              <p style="margin:0;font-size:13.5px;color:var(--text-muted);max-width:280px">Modern retail platform for curated electronics, workspace tools, and everyday carry.</p>
            </div>
            <div class="footer-col">
              <h4>Company</h4>
              <div class="footer-links">
                <button type="button" data-nav="home">About Us</button>
                <button type="button" data-cat="ALL">Catalog</button>
                <button type="button" data-cat="SPECIAL_OFFERS">Special Offers</button>
              </div>
            </div>
            <div class="footer-col">
              <h4>Customer Help</h4>
              <div class="footer-links">
                <button type="button" data-nav="my-orders">Order Tracking</button>
                <button type="button" data-nav="cart">Shipping &amp; Returns</button>
                <button type="button" data-nav="login">Account Support</button>
              </div>
            </div>
            <div class="footer-col">
              <h4>Connect</h4>
              <div class="footer-links">
                <span>support@shopsphere.com</span>
                <span>Mon–Fri, 9am–6pm PST</span>
                <div style="display:flex;gap:8px;margin-top:6px">
                  <span class="badge badge-neutral">X / Twitter</span>
                  <span class="badge badge-neutral">Instagram</span>
                </div>
              </div>
            </div>
          </div>
          <div class="footer-bottom">
            <span>&copy; 2026 ShopSphere Inc. All rights reserved.</span>
            <span>Privacy Policy &middot; Terms of Service &middot; Accessibility</span>
          </div>
        </div>
      </footer>
    `;
  }

  function renderHome() {
    const featured = state.products.filter((p) => p.featured).slice(0, 4);
    const best = state.products.filter((p) => p.bestSeller).slice(0, 4);
    return `
      <main><div class="container">
        <section class="hero-banner">
          <div class="hero-content">
            <span class="hero-pill">Winter Tech Event &mdash; Up to 25% Off</span>
            <h1 class="hero-title">Precision Gear for Work and Everyday Carry</h1>
            <p class="hero-desc">Discover curated audio, smart wearables, and ergonomic desk essentials backed by fast 2-day shipping and 30-day returns.</p>
            <div class="hero-actions">
              <button type="button" class="btn btn-secondary btn-lg" data-cat="ALL">Shop Now ${icon('arrow-right', 16)}</button>
              <button type="button" class="btn btn-ghost btn-lg" style="color:#fff;border:1px solid rgba(255,255,255,0.3)" data-cat="SPECIAL_OFFERS">View Special Offers</button>
            </div>
          </div>
          <div class="hero-media"><img src="./images/hero-banner.jpg" alt="Modern desk setup with laptop and headphones" /></div>
        </section>

        <section class="section">
          <div class="section-header">
            <div><h2 class="section-title">Popular Categories</h2><p class="section-subtitle">Explore curated hardware across four core collections.</p></div>
            <button type="button" class="btn btn-ghost" data-cat="ALL">Browse All ${icon('arrow-right', 15)}</button>
          </div>
          <div class="categories-grid">
            ${state.categories.map((c) => {
              const cnt = state.products.filter((p) => p.categoryId === c.id).length;
              return `<button type="button" class="category-tile" data-cat="${c.id}"><div class="category-icon">${icon(c.icon || 'tag', 20)}</div><div><h3>${esc(c.name)}</h3><p>${cnt} ${cnt === 1 ? 'product' : 'products'}</p></div></button>`;
            }).join('')}
          </div>
        </section>

        <section class="section" style="padding-top:12px">
          <div class="section-header">
            <div><h2 class="section-title">Featured Products</h2><p class="section-subtitle">Handpicked essentials crafted for studio and travel.</p></div>
            <button type="button" class="btn btn-ghost" data-cat="ALL">View All Products ${icon('arrow-right', 15)}</button>
          </div>
          <div class="products-grid-4">${featured.map(renderProductCard).join('')}</div>
        </section>

        <section class="section" style="padding-top:8px;padding-bottom:8px">
          <div class="promo-strip">
            <div>
              <span class="promo-eyebrow">Limited-Time Bundle</span>
              <h2 style="margin:0 0 6px;font-size:22px;color:var(--navy-900)">Save $45 on Workspace Essentials</h2>
              <p style="margin:0;color:var(--text-muted);font-size:14.5px">Pair any Mechanical Keyboard with our Architectural LED Desk Lamp and get free express delivery at checkout.</p>
            </div>
            <button type="button" class="btn btn-primary btn-lg" data-cat="SPECIAL_OFFERS">Explore Bundle Deals</button>
          </div>
        </section>

        <section class="section">
          <div class="section-header">
            <div><h2 class="section-title">Best-Selling Products</h2><p class="section-subtitle">Top-rated customer favorites this season.</p></div>
            <button type="button" class="btn btn-ghost" data-cat="ALL">See Top Sellers ${icon('arrow-right', 15)}</button>
          </div>
          <div class="products-grid-4">${best.map(renderProductCard).join('')}</div>
        </section>
      </div></main>
    `;
  }

  function renderCatalog() {
    let list = [...state.products];
    if (state.selectedCategory === 'SPECIAL_OFFERS') list = list.filter((p) => p.specialOffer || p.compareAtPrice);
    else if (state.selectedCategory !== 'ALL') list = list.filter((p) => p.categoryId === state.selectedCategory);
    if (state.searchQuery.trim()) {
      const q = state.searchQuery.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.categoryName.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q));
    }
    if (state.priceRange === 'UNDER_150') list = list.filter((p) => p.price < 150);
    if (state.priceRange === '150_300') list = list.filter((p) => p.price >= 150 && p.price <= 300);
    if (state.priceRange === 'OVER_300') list = list.filter((p) => p.price > 300);
    if (state.inStockOnly) list = list.filter((p) => p.stock > 0);
    if (state.sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (state.sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    else list.sort((a, b) => b.popularity - a.popularity);

    const pageSize = 6;
    const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
    const safePage = Math.min(state.page, totalPages);
    const items = list.slice((safePage - 1) * pageSize, safePage * pageSize);

    return `
      <main class="section" style="padding-top:28px"><div class="container">
        <div class="breadcrumbs"><button type="button" data-nav="home">Home</button><span>/</span><span style="color:var(--navy-900);font-weight:600">All Products</span></div>
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;margin-bottom:22px">
          <h1 style="margin:0;font-size:28px;color:var(--navy-900)">Product Catalog</h1>
        </div>
        <div class="catalog-layout">
          <aside class="filter-sidebar">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
              <h3 style="margin:0;font-size:16px;color:var(--navy-900)">Filters</h3>
              <button type="button" data-action="reset-filters" style="background:none;border:none;color:var(--accent-600);font-size:12.5px;font-weight:600;cursor:pointer">Reset</button>
            </div>
            <div class="filter-group">
              <h4>Category</h4>
              <label class="filter-option"><input type="radio" name="f-cat" value="ALL" ${state.selectedCategory === 'ALL' ? 'checked' : ''} data-filter="cat" /><span>All Categories</span></label>
              ${state.categories.map((c) => `<label class="filter-option"><input type="radio" name="f-cat" value="${c.id}" ${state.selectedCategory === c.id ? 'checked' : ''} data-filter="cat" /><span>${esc(c.name)}</span></label>`).join('')}
            </div>
            <div class="filter-group">
              <h4>Price Range</h4>
              ${[['ALL', 'Any Price'], ['UNDER_150', 'Under $150'], ['150_300', '$150 – $300'], ['OVER_300', '$300 & Above']].map(([id, lbl]) => `
                <label class="filter-option"><input type="radio" name="f-price" value="${id}" ${state.priceRange === id ? 'checked' : ''} data-filter="price" /><span>${lbl}</span></label>
              `).join('')}
            </div>
            <div class="filter-group">
              <h4>Availability</h4>
              <label class="filter-option"><input type="checkbox" ${state.inStockOnly ? 'checked' : ''} data-filter="instock" /><span>In Stock Only</span></label>
            </div>
          </aside>
          <div>
            <div class="catalog-toolbar">
              <span style="font-size:13.5px;color:var(--text-muted)">Showing <strong>${items.length}</strong> of <strong>${list.length}</strong> products</span>
              <div style="display:flex;align-items:center;gap:10px">
                <button type="button" class="btn btn-secondary btn-sm" data-action="toggle-loading">${state.previewLoading ? 'Hide Loading State' : 'Preview Loading State'}</button>
                <select class="form-select" style="width:auto;padding:6px 10px" data-filter="sort">
                  <option value="popularity" ${state.sortBy === 'popularity' ? 'selected' : ''}>Sort: Popularity</option>
                  <option value="price-asc" ${state.sortBy === 'price-asc' ? 'selected' : ''}>Price: Low to High</option>
                  <option value="price-desc" ${state.sortBy === 'price-desc' ? 'selected' : ''}>Price: High to Low</option>
                </select>
              </div>
            </div>
            ${state.previewLoading ? `
              <div class="products-grid-3">${Array(6).fill('<div class="product-card"><div class="skeleton-box" style="aspect-ratio:1/1;border-radius:0"></div><div class="product-body"><div class="skeleton-box" style="height:12px;width:45%"></div><div class="skeleton-box" style="height:18px;width:85%"></div><div class="skeleton-box" style="height:36px;width:100%;margin-top:10px"></div></div></div>').join('')}</div>
            ` : items.length === 0 ? `
              <div class="card" style="padding:52px 24px;text-align:center">
                <h3 style="margin:0 0 8px;color:var(--navy-900)">No matching products found</h3>
                <p style="margin:0 0 18px;color:var(--text-muted)">Try adjusting your search keywords, price range, or availability filters.</p>
                <button type="button" class="btn btn-primary" data-action="reset-filters">Reset All Filters</button>
              </div>
            ` : `
              <div class="products-grid-3">${items.map(renderProductCard).join('')}</div>
              <div class="pagination">
                <span style="font-size:13px;color:var(--text-muted)">Page ${safePage} of ${totalPages}</span>
                <div class="pagination-pages">
                  <button type="button" class="btn btn-secondary btn-sm" ${safePage <= 1 ? 'disabled' : ''} data-page="${safePage - 1}">Previous</button>
                  ${Array.from({ length: totalPages }).map((_, i) => `<button type="button" class="page-btn ${safePage === i + 1 ? 'is-active' : ''}" data-page="${i + 1}">${i + 1}</button>`).join('')}
                  <button type="button" class="btn btn-secondary btn-sm" ${safePage >= totalPages ? 'disabled' : ''} data-page="${safePage + 1}">Next</button>
                </div>
              </div>
            `}
          </div>
        </div>
      </div></main>
    `;
  }

  function renderPdp() {
    const p = state.products.find((x) => x.id === state.route.params?.productId) || state.products[0];
    const gallery = p.gallery || [p.image];
    const isOut = p.stock <= 0;
    const related = state.products.filter((x) => x.id !== p.id).slice(0, 4);
    return `
      <main class="section" style="padding-top:28px"><div class="container">
        <div class="breadcrumbs"><button type="button" data-nav="home">Home</button><span>/</span><button type="button" data-cat="${p.categoryId}">${esc(p.categoryName)}</button><span>/</span><span style="color:var(--navy-900);font-weight:600">${esc(p.name)}</span></div>
        <section class="pdp-grid">
          <div>
            <div class="pdp-main-img"><img src="${esc(gallery[state.pdpThumbIdx] || p.image)}" alt="${esc(p.name)}" /></div>
            <div class="pdp-thumbs">${gallery.map((img, i) => `<button type="button" class="pdp-thumb ${state.pdpThumbIdx === i ? 'is-active' : ''}" data-thumb="${i}"><img src="${esc(img)}" alt="Thumbnail ${i + 1}" /></button>`).join('')}</div>
          </div>
          <div>
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">
              ${badge(isOut ? 'Out of Stock' : 'In Stock')}
              <span style="font-size:12.5px;color:var(--text-muted)">${isOut ? 'Currently unavailable' : `${p.stock} units left`} &middot; SKU: ${esc(p.sku)}</span>
            </div>
            <h1 style="margin:0 0 10px;font-size:28px;color:var(--navy-900)">${esc(p.name)}</h1>
            <div class="product-rating" style="margin-bottom:14px">
              <span class="stars-row">${Array(5).fill(icon('star', 14, true)).join('')}</span>
              <strong>${p.rating.toFixed(1)}</strong><span style="color:var(--text-muted)">(${p.reviewCount} verified reviews)</span>
            </div>
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px">
              <span style="font-size:28px;font-weight:800;color:var(--navy-900)">$${p.price.toFixed(2)}</span>
              ${p.compareAtPrice ? `<span style="font-size:16px;color:var(--text-light);text-decoration:line-through">$${p.compareAtPrice.toFixed(2)}</span><span class="badge badge-danger">Save $${(p.compareAtPrice - p.price).toFixed(0)}</span>` : ''}
            </div>
            <p style="margin:0 0 22px;color:var(--text-secondary);font-size:14.5px;line-height:1.65">${esc(p.description)}</p>
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:24px">
              <div class="qty-stepper">
                <button type="button" data-action="pdp-dec" ${isOut || state.pdpQty <= 1 ? 'disabled' : ''}>&minus;</button>
                <span>${state.pdpQty}</span>
                <button type="button" data-action="pdp-inc" ${isOut || state.pdpQty >= p.stock ? 'disabled' : ''}>+</button>
              </div>
              <button type="button" class="btn btn-primary btn-lg" style="flex:1" ${isOut ? 'disabled' : ''} data-action="pdp-add" data-id="${p.id}">
                ${icon('cart', 17)} ${isOut ? 'Out of Stock' : 'Add to Cart'}
              </button>
            </div>
            <h3 style="margin:0 0 8px;font-size:15px;color:var(--navy-900)">Technical Specifications</h3>
            <table class="specs-table"><tbody>${p.specs.map((r) => `<tr><th>${esc(r.label)}</th><td>${esc(r.value)}</td></tr>`).join('')}</tbody></table>
          </div>
        </section>
        <section class="section">
          <div class="section-header"><h2 class="section-title">Related Products</h2></div>
          <div class="products-grid-4">${related.map(renderProductCard).join('')}</div>
        </section>
      </div></main>
    `;
  }

  function renderCart() {
    const items = state.previewEmptyCart ? [] : cartDetailed();
    const sub = cartSubtotal();
    const ship = items.length === 0 || sub >= 100 ? 0 : 12;
    const tax = Number((sub * 0.08).toFixed(2));
    const total = Number((sub + tax + ship).toFixed(2));
    return `
      <main class="section" style="padding-top:28px"><div class="container">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:22px">
          <h1 style="margin:0;font-size:28px;color:var(--navy-900)">Shopping Cart</h1>
          <button type="button" class="btn btn-secondary btn-sm" data-action="toggle-empty-cart">${state.previewEmptyCart ? 'Restore Cart Items' : 'Preview Empty Cart State'}</button>
        </div>
        ${items.length === 0 ? `
          <div class="card" style="padding:52px 24px;text-align:center">
            <h3 style="margin:0 0 8px;color:var(--navy-900)">Your shopping cart is empty</h3>
            <p style="margin:0 0 18px;color:var(--text-muted)">Looks like you haven't added any curated tech or workspace essentials yet.</p>
            <button type="button" class="btn btn-primary" data-cat="ALL">Browse Products</button>
          </div>
        ` : `
          <div class="two-col-checkout">
            <div style="display:grid;gap:14px">
              ${items.map(({ product, quantity }) => `
                <div class="cart-item-card">
                  <img src="${esc(product.image)}" alt="${esc(product.name)}" class="cart-item-img" data-action="view-product" data-id="${product.id}" style="cursor:pointer" />
                  <div style="flex:1;min-width:180px">
                    <div style="font-size:12px;color:var(--text-muted)">${esc(product.sku)}</div>
                    <h3 style="margin:2px 0 4px;font-size:16px;color:var(--navy-900);cursor:pointer" data-action="view-product" data-id="${product.id}">${esc(product.name)}</h3>
                    <div style="font-weight:700;color:var(--navy-900)">$${product.price.toFixed(2)}</div>
                  </div>
                  <div class="qty-stepper">
                    <button type="button" data-cart-dec="${product.id}">&minus;</button>
                    <span>${quantity}</span>
                    <button type="button" data-cart-inc="${product.id}">+</button>
                  </div>
                  <button type="button" class="btn btn-danger-outline btn-sm" data-cart-rm="${product.id}" aria-label="Remove">${icon('trash', 15)}</button>
                </div>
              `).join('')}
            </div>
            <aside class="summary-card">
              <h2 style="margin:0 0 16px;font-size:18px;color:var(--navy-900)">Order Summary</h2>
              <div class="summary-row"><span>Subtotal</span><strong>$${sub.toFixed(2)}</strong></div>
              <div class="summary-row"><span>Shipping</span><strong style="color:var(--success-600)">${ship === 0 ? 'Free' : `$${ship.toFixed(2)}`}</strong></div>
              <div class="summary-row"><span>Estimated Tax (8%)</span><strong>$${tax.toFixed(2)}</strong></div>
              <div class="summary-total"><span>Total</span><span>$${total.toFixed(2)}</span></div>
              <button type="button" class="btn btn-primary btn-lg btn-block" style="margin-top:18px" data-nav="checkout">Proceed to Checkout ${icon('arrow-right', 16)}</button>
              <button type="button" class="btn btn-secondary btn-block" style="margin-top:10px" data-cat="ALL">Continue Shopping</button>
            </aside>
          </div>
        `}
      </div></main>
    `;
  }

  function renderCheckout() {
    const items = cartDetailed();
    const sub = cartSubtotal();
    const ship = sub >= 100 || sub === 0 ? 0 : 12;
    const tax = Number((sub * 0.08).toFixed(2));
    const total = Number((sub + tax + ship).toFixed(2));
    const a = state.checkoutAddress;
    const e = state.checkoutErrors;
    return `
      <div class="minimal-header"><div class="container minimal-header-inner">
        <button type="button" class="btn btn-ghost btn-sm" data-nav="cart">${icon('arrow-left', 16)} Back to Cart</button>
        <div style="display:flex;align-items:center;gap:8px;font-weight:700;color:var(--navy-900)">${icon('lock', 16)}<span>ShopSphere Checkout</span></div>
        <button type="button" class="btn btn-secondary btn-sm" data-action="preview-checkout-err">Preview Validation Errors</button>
      </div></div>
      <main class="section" style="padding-top:28px"><div class="container">
        ${items.length === 0 ? `
          <div class="card" style="padding:52px 24px;text-align:center">
            <h3 style="margin:0 0 8px;color:var(--navy-900)">No items in your checkout</h3>
            <button type="button" class="btn btn-primary" data-cat="ALL">Browse Products</button>
          </div>
        ` : `
          <form class="two-col-checkout" data-form="checkout" novalidate>
            <div style="display:grid;gap:20px">
              ${state.checkoutBannerError ? `<div class="alert alert-danger" style="margin:0">${icon('alert', 18)}<span>${esc(state.checkoutBannerError)}</span></div>` : ''}
              <section class="card" style="padding:24px">
                <h2 style="margin:0 0 18px;font-size:18px;color:var(--navy-900)">1. Delivery Address</h2>
                <div class="form-field"><label class="form-label">Full Name</label><input class="form-input ${e.fullName ? 'is-error' : ''}" id="chk-fullName" value="${esc(a.fullName)}" />${e.fullName ? `<div class="form-error">${e.fullName}</div>` : ''}</div>
                <div class="form-field"><label class="form-label">Street Address</label><input class="form-input ${e.street ? 'is-error' : ''}" id="chk-street" value="${esc(a.street)}" />${e.street ? `<div class="form-error">${e.street}</div>` : ''}</div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
                  <div class="form-field"><label class="form-label">City</label><input class="form-input ${e.city ? 'is-error' : ''}" id="chk-city" value="${esc(a.city)}" />${e.city ? `<div class="form-error">${e.city}</div>` : ''}</div>
                  <div class="form-field"><label class="form-label">Postal Code</label><input class="form-input ${e.postalCode ? 'is-error' : ''}" id="chk-postalCode" value="${esc(a.postalCode)}" />${e.postalCode ? `<div class="form-error">${e.postalCode}</div>` : ''}</div>
                </div>
                <div class="form-field" style="margin-bottom:0"><label class="form-label">Phone Number</label><input class="form-input ${e.phone ? 'is-error' : ''}" id="chk-phone" value="${esc(a.phone)}" />${e.phone ? `<div class="form-error">${e.phone}</div>` : ''}</div>
              </section>
              <section class="card" style="padding:24px">
                <h2 style="margin:0 0 16px;font-size:18px;color:var(--navy-900)">2. Payment Method (Simulated)</h2>
                <label class="payment-option ${state.checkoutPayment === 'card' ? 'is-selected' : ''}"><div style="display:flex;align-items:center;gap:12px"><input type="radio" name="pay" value="card" ${state.checkoutPayment === 'card' ? 'checked' : ''} data-action="pay-select" /><div><div style="font-weight:600;color:var(--navy-900)">Credit / Debit Card (Demo)</div><div style="font-size:12.5px;color:var(--text-muted)">Visa ending in 4242 &middot; No real charge</div></div></div>${icon('card', 20)}</label>
                <label class="payment-option ${state.checkoutPayment === 'cod' ? 'is-selected' : ''}"><div style="display:flex;align-items:center;gap:12px"><input type="radio" name="pay" value="cod" ${state.checkoutPayment === 'cod' ? 'checked' : ''} data-action="pay-select" /><div><div style="font-weight:600;color:var(--navy-900)">Cash on Delivery</div><div style="font-size:12.5px;color:var(--text-muted)">Pay upon courier arrival</div></div></div>${icon('truck', 20)}</label>
              </section>
            </div>
            <aside class="summary-card">
              <h2 style="margin:0 0 16px;font-size:18px;color:var(--navy-900)">Order Summary (${cartCount()} items)</h2>
              <div style="display:grid;gap:12px;margin-bottom:18px">
                ${items.map(({ product, quantity, lineTotal }) => `<div style="display:flex;align-items:center;gap:12px"><img src="${esc(product.image)}" alt="" style="width:44px;height:44px;border-radius:8px;object-fit:cover;background:var(--bg-studio)" /><div style="flex:1;min-width:0"><div style="font-size:13.5px;font-weight:600;color:var(--navy-900);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(product.name)}</div><div style="font-size:12px;color:var(--text-muted)">Qty: ${quantity}</div></div><strong style="font-size:13.5px">$${lineTotal.toFixed(2)}</strong></div>`).join('')}
              </div>
              <div style="border-top:1px solid var(--border-light);padding-top:14px">
                <div class="summary-row"><span>Subtotal</span><strong>$${sub.toFixed(2)}</strong></div>
                <div class="summary-row"><span>Shipping</span><strong style="color:var(--success-600)">${ship === 0 ? 'Free' : `$${ship.toFixed(2)}`}</strong></div>
                <div class="summary-row"><span>Tax (8%)</span><strong>$${tax.toFixed(2)}</strong></div>
              </div>
              <div class="summary-total"><span>Total</span><span>$${total.toFixed(2)}</span></div>
              <button type="submit" class="btn btn-primary btn-lg btn-block" style="margin-top:18px">${icon('check', 16)} Place Order &mdash; $${total.toFixed(2)}</button>
            </aside>
          </form>
        `}
      </div></main>
    `;
  }

  function renderConfirmation() {
    const o = state.lastOrder;
    return `
      <main class="section" style="padding-top:36px"><div class="container" style="max-width:680px">
        <section class="card" style="padding:36px;text-align:center">
          <div style="width:58px;height:58px;margin:0 auto 14px;border-radius:9999px;background:var(--success-100);color:var(--success-600);display:grid;place-items:center">${icon('check', 28)}</div>
          <h1 style="margin:0 0 8px;font-size:28px;color:var(--navy-900)">Thank you! Your order is confirmed.</h1>
          <p style="margin:0 0 16px;color:var(--text-muted)">We've sent a confirmation email to ${esc(o.customerEmail)} with tracking details.</p>
          <span class="badge badge-info" style="font-size:13px;padding:6px 14px">Order ID: ${esc(o.id)}</span>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;text-align:left;margin-top:28px;padding-top:22px;border-top:1px solid var(--border-light)">
            <div><h3 style="margin:0 0 6px;font-size:13.5px;color:var(--navy-900)">Delivery Address</h3><p style="margin:0;font-size:13.5px;color:var(--text-secondary);line-height:1.6">${esc(o.address.fullName)}<br/>${esc(o.address.street)}<br/>${esc(o.address.city)}, ${esc(o.address.postalCode)}</p></div>
            <div><h3 style="margin:0 0 6px;font-size:13.5px;color:var(--navy-900)">Payment &amp; Delivery</h3><p style="margin:0;font-size:13.5px;color:var(--text-secondary);line-height:1.6">${esc(o.paymentMethod)}<br/>Estimated arrival: Dec 21, 2026</p></div>
          </div>
          <div style="text-align:left;margin-top:24px;padding-top:18px;border-top:1px solid var(--border-light)">
            <h3 style="margin:0 0 12px;font-size:14px;color:var(--navy-900)">Order Summary</h3>
            <div style="display:grid;gap:10px">${o.items.map((i) => `<div style="display:flex;justify-content:space-between;font-size:13.5px"><span>${esc(i.name)} &times; ${i.quantity}</span><strong>$${(i.price * i.quantity).toFixed(2)}</strong></div>`).join('')}</div>
            <div class="summary-total"><span>Total Paid</span><span>$${o.total.toFixed(2)}</span></div>
          </div>
          <div style="display:flex;justify-content:center;flex-wrap:wrap;gap:12px;margin-top:26px">
            <button type="button" class="btn btn-primary btn-lg" data-cat="ALL">Continue Shopping</button>
            <button type="button" class="btn btn-secondary btn-lg" data-nav="my-orders">View Order History</button>
          </div>
        </section>
      </div></main>
    `;
  }

  function renderMyOrders() {
    return `
      <main class="section" style="padding-top:28px"><div class="container">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:22px">
          <div><h1 style="margin:0;font-size:28px;color:var(--navy-900)">My Orders</h1><p style="margin:4px 0 0;color:var(--text-muted)">Track shipments, inspect receipts, or cancel pending orders.</p></div>
          <button type="button" class="btn btn-primary" data-cat="ALL">Shop Catalog</button>
        </div>
        <div class="table-wrap"><table class="data-table"><thead><tr><th>Order ID</th><th>Date</th><th>Total</th><th>Status</th><th style="text-align:right">Actions</th></tr></thead><tbody>
          ${state.orders.map((o) => `<tr>
            <td style="font-weight:700;color:var(--navy-900)">${esc(o.id)}</td>
            <td>${esc(o.date)}</td>
            <td style="font-weight:600">$${o.total.toFixed(2)}</td>
            <td>${badge(o.status)}</td>
            <td style="text-align:right"><div style="display:inline-flex;gap:8px">
              <button type="button" class="btn btn-secondary btn-sm" data-view-order="${esc(o.id)}">View Details</button>
              ${o.status === 'Processing' ? `<button type="button" class="btn btn-danger-outline btn-sm" data-cancel-order="${esc(o.id)}">Cancel Order</button>` : ''}
            </div></td>
          </tr>`).join('')}
        </tbody></table></div>
      </div></main>
    `;
  }

  function renderLogin() {
    return `
      <main class="auth-shell">
        <div style="text-align:center;margin-bottom:18px">
          <button type="button" class="brand-logo brand-logo--dark" style="margin:0 auto 10px" data-nav="home"><span class="brand-mark brand-mark--navy">${icon('bag', 18)}</span><span>ShopSphere</span></button>
          <h1 style="margin:0 0 4px;font-size:26px;color:var(--navy-900)">Welcome back</h1>
          <p style="margin:0;color:var(--text-muted);font-size:14px">Sign in to your ShopSphere account</p>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:12px">
            <button type="button" class="btn btn-secondary btn-sm" data-action="prev-bad-login">Preview Invalid Credentials</button>
            <button type="button" class="btn btn-secondary btn-sm" data-nav="unauthorized">Preview Unauthorized Access</button>
            <button type="button" class="btn btn-secondary btn-sm" data-action="prev-ok-login">Preview Success</button>
          </div>
        </div>
        <div class="auth-card">
          ${state.authMsg ? `<div class="alert alert-${state.authMsg.tone}">${icon(state.authMsg.tone === 'danger' ? 'alert' : 'check', 18)}<span>${esc(state.authMsg.text)}</span></div>` : ''}
          <form data-form="login" novalidate>
            <div class="form-field"><label class="form-label">Email address</label><input type="email" class="form-input" id="login-email" value="${esc(state.loginForm.email)}" /></div>
            <div class="form-field"><label class="form-label">Password</label><input type="password" class="form-input" id="login-password" value="${esc(state.loginForm.password)}" /></div>
            <button type="submit" class="btn btn-primary btn-lg btn-block">Sign In</button>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px">
              <button type="button" class="btn btn-secondary btn-sm" data-action="demo-customer">Demo Customer</button>
              <button type="button" class="btn btn-secondary btn-sm" data-action="admin-portal">Demo Admin</button>
            </div>
            <p style="text-align:center;margin:18px 0 0;font-size:13.5px;color:var(--text-muted)">New to ShopSphere? <button type="button" data-nav="register" style="background:none;border:none;color:var(--navy-900);font-weight:700;cursor:pointer">Create an account</button></p>
          </form>
        </div>
      </main>
    `;
  }

  function renderRegister() {
    const e = state.regErrors;
    const f = state.regForm;
    return `
      <main class="auth-shell">
        <div style="text-align:center;margin-bottom:18px">
          <button type="button" class="brand-logo brand-logo--dark" style="margin:0 auto 10px" data-nav="home"><span class="brand-mark brand-mark--navy">${icon('bag', 18)}</span><span>ShopSphere</span></button>
          <h1 style="margin:0 0 4px;font-size:26px;color:var(--navy-900)">Create your account</h1>
          <p style="margin:0;color:var(--text-muted);font-size:14px">Join ShopSphere for fast checkout and order tracking.</p>
          <div style="margin-top:12px"><button type="button" class="btn btn-secondary btn-sm" data-action="prev-reg-err">Preview Validation Errors</button></div>
        </div>
        <div class="auth-card">
          ${state.regSuccess ? `
            <div class="alert alert-success">${icon('check', 18)}<div><strong>Account Created!</strong><div>Welcome to ShopSphere. Your account is ready.</div></div></div>
            <button type="button" class="btn btn-primary btn-block" data-nav="home">Start Shopping</button>
          ` : `
            <form data-form="register" novalidate>
              <div class="form-field"><label class="form-label">Full name</label><input class="form-input ${e.fullName ? 'is-error' : ''}" id="reg-name" value="${esc(f.fullName)}" placeholder="Maya Lin" />${e.fullName ? `<div class="form-error">${e.fullName}</div>` : ''}</div>
              <div class="form-field"><label class="form-label">Email address</label><input type="email" class="form-input ${e.email ? 'is-error' : ''}" id="reg-email" value="${esc(f.email)}" placeholder="maya.lin@example.com" />${e.email ? `<div class="form-error">${e.email}</div>` : ''}</div>
              <div class="form-field"><label class="form-label">Password</label><input type="password" class="form-input ${e.password ? 'is-error' : ''}" id="reg-pass" value="${esc(f.password)}" placeholder="Minimum 8 characters" />${e.password ? `<div class="form-error">${e.password}</div>` : ''}</div>
              <div class="form-field"><label class="form-label">Confirm password</label><input type="password" class="form-input ${e.confirmPassword ? 'is-error' : ''}" id="reg-confirm" value="${esc(f.confirmPassword)}" placeholder="Re-enter your password" />${e.confirmPassword ? `<div class="form-error">${e.confirmPassword}</div>` : ''}</div>
              <button type="submit" class="btn btn-primary btn-lg btn-block" style="margin-top:8px">Create Account</button>
              <p style="text-align:center;margin:18px 0 0;font-size:13.5px;color:var(--text-muted)">Already have an account? <button type="button" data-nav="login" style="background:none;border:none;color:var(--navy-900);font-weight:700;cursor:pointer">Sign in</button></p>
            </form>
          `}
        </div>
      </main>
    `;
  }

  function renderAdminShell() {
    const titles = {
      'admin-overview': 'Dashboard Overview',
      'admin-products': 'Product Management',
      'admin-categories': 'Category Management',
      'admin-orders': 'Order Management',
      'admin-customers': 'Customer Management',
      'admin-inventory': 'Inventory Management',
    };
    const navItems = [
      ['admin-overview', 'Overview', 'layout'],
      ['admin-products', 'Products', 'box'],
      ['admin-categories', 'Categories', 'tag'],
      ['admin-orders', 'Orders', 'receipt'],
      ['admin-customers', 'Customers', 'users'],
      ['admin-inventory', 'Inventory', 'layers'],
    ];

    let body = '';
    if (state.route.name === 'admin-overview') {
      const low = state.products.filter((p) => p.stock <= 6);
      const maxRev = Math.max(...state.monthlySales.map((m) => m.revenue));
      const totalSales = state.orders.reduce((s, o) => s + (o.status !== 'Cancelled' ? o.total : 0), 127410);
      body = `
        <div style="display:grid;gap:22px">
          <div class="kpi-grid">
            <div class="kpi-card"><div class="kpi-label">Total Sales</div><div class="kpi-value">$${totalSales.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div><div class="kpi-delta">+14.2% vs last month</div></div>
            <div class="kpi-card"><div class="kpi-label">Total Orders</div><div class="kpi-value">${(1477 + state.orders.length).toLocaleString()}</div><div class="kpi-delta">+8.6% vs last month</div></div>
            <div class="kpi-card"><div class="kpi-label">Total Customers</div><div class="kpi-value">${(3917 + state.customers.length).toLocaleString()}</div><div class="kpi-delta" style="color:var(--text-muted)">214 new this week</div></div>
            <div class="kpi-card"><div class="kpi-label">Total Products</div><div class="kpi-value">${state.products.length}</div><div class="kpi-delta" style="color:var(--warning-700)">${low.length} low-stock alerts</div></div>
          </div>
          <div class="admin-charts-row">
            <section class="card" style="padding:22px">
              <div style="display:flex;justify-content:space-between;align-items:center"><h2 style="margin:0;font-size:16px;color:var(--navy-900)">Monthly Sales Overview</h2><span style="font-size:12.5px;color:var(--text-muted)">Jul &ndash; Dec 2026</span></div>
              <div class="bar-chart">${state.monthlySales.map((m) => `<div class="bar-col"><div class="bar-fill ${m.highlight ? 'is-highlight' : ''}" style="height:${Math.round((m.revenue / maxRev) * 100)}%"></div><span class="bar-label">${m.month}</span></div>`).join('')}</div>
            </section>
            <section class="card" style="padding:22px">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px"><h2 style="margin:0;font-size:16px;color:var(--navy-900)">Low-Stock Alerts</h2><button type="button" data-nav="admin-inventory" style="background:none;border:none;color:var(--accent-600);font-weight:600;cursor:pointer">Manage</button></div>
              <div style="display:grid;gap:12px">${low.map((p) => `<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-radius:10px;background:var(--bg-page);border:1px solid var(--border-light)"><div><div style="font-weight:600;font-size:13.5px;color:var(--navy-900)">${esc(p.name)}</div><div style="font-size:12px;color:var(--text-muted)">${esc(p.sku)}</div></div><span class="badge ${p.stock === 0 ? 'badge-danger' : 'badge-warning'}">${p.stock} left</span></div>`).join('')}</div>
            </section>
          </div>
          <section class="card" style="padding:22px">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px"><h2 style="margin:0;font-size:16px;color:var(--navy-900)">Recent Orders</h2><button type="button" data-nav="admin-orders" style="background:none;border:none;color:var(--accent-600);font-weight:600;cursor:pointer">View All Orders</button></div>
            <div class="table-wrap" style="border:none"><table class="data-table"><thead><tr><th>Order ID</th><th>Customer</th><th>Date</th><th>Amount</th><th>Status</th></tr></thead><tbody>
              ${state.orders.slice(0, 4).map((o) => `<tr><td style="font-weight:700;color:var(--navy-900)">${esc(o.id)}</td><td>${esc(o.customerName)}</td><td>${esc(o.date)}</td><td style="font-weight:600">$${o.total.toFixed(2)}</td><td>${badge(o.status)}</td></tr>`).join('')}
            </tbody></table></div>
          </section>
        </div>
      `;
    } else if (state.route.name === 'admin-products') {
      body = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px">
          <p style="margin:0;color:var(--text-muted);font-size:14px">Manage catalog listings, pricing, and availability (${state.products.length} products).</p>
          <button type="button" class="btn btn-primary" data-action="adm-add-prod">${icon('plus', 16)} Add Product</button>
        </div>
        <div class="table-wrap"><table class="data-table"><thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th style="text-align:right">Actions</th></tr></thead><tbody>
          ${state.products.map((p) => `<tr>
            <td><div style="display:flex;align-items:center;gap:12px"><img src="${esc(p.image)}" alt="" style="width:42px;height:42px;border-radius:8px;object-fit:cover;background:var(--bg-studio)" /><div><div style="font-weight:600;color:var(--navy-900)">${esc(p.name)}</div><div style="font-size:12px;color:var(--text-muted)">SKU: ${esc(p.sku)}</div></div></div></td>
            <td>${esc(p.categoryName)}</td><td style="font-weight:600">$${p.price.toFixed(2)}</td><td>${p.stock}</td>
            <td>${badge(p.stock <= 0 ? 'Out of Stock' : p.stock <= 6 ? 'Low Stock' : 'Active')}</td>
            <td style="text-align:right"><div style="display:inline-flex;gap:8px"><button type="button" class="btn btn-secondary btn-sm" data-adm-edit-prod="${p.id}">Edit</button><button type="button" class="btn btn-danger-outline btn-sm" data-adm-del-prod="${p.id}">Delete</button></div></td>
          </tr>`).join('')}
        </tbody></table></div>
      `;
    } else if (state.route.name === 'admin-categories') {
      body = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px">
          <p style="margin:0;color:var(--text-muted);font-size:14px">Organize storefront taxonomy and product groupings.</p>
          <button type="button" class="btn btn-primary" data-action="adm-add-cat">${icon('plus', 16)} Add Category</button>
        </div>
        <div class="products-grid-3">${state.categories.map((c) => {
          const cnt = state.products.filter((p) => p.categoryId === c.id).length;
          return `<div class="card" style="padding:20px;display:flex;flex-direction:column;gap:12px"><div style="display:flex;justify-content:space-between;align-items:center"><div class="category-icon">${icon(c.icon || 'tag', 20)}</div><span class="badge badge-success">${cnt} ${cnt === 1 ? 'product' : 'products'}</span></div><div><h3 style="margin:0 0 4px;font-size:16px;color:var(--navy-900)">${esc(c.name)}</h3><p style="margin:0;font-size:13px;color:var(--text-muted)">${esc(c.description)}</p></div><div style="display:flex;gap:8px;margin-top:auto"><button type="button" class="btn btn-secondary btn-sm" data-adm-edit-cat="${c.id}">Edit</button><button type="button" class="btn btn-danger-outline btn-sm" data-adm-del-cat="${c.id}">Delete</button></div></div>`;
        }).join('')}</div>
      `;
    } else if (state.route.name === 'admin-orders') {
      body = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px">
          <p style="margin:0;color:var(--text-muted);font-size:14px">Inspect customer orders and update fulfillment status.</p>
          <span style="font-size:13.5px;font-weight:600;color:var(--navy-900)">${state.orders.length} orders</span>
        </div>
        <div class="table-wrap"><table class="data-table"><thead><tr><th>Order ID</th><th>Customer</th><th>Date</th><th>Amount</th><th>Status</th><th style="text-align:right">Details</th></tr></thead><tbody>
          ${state.orders.map((o) => `<tr>
            <td style="font-weight:700;color:var(--navy-900)">${esc(o.id)}</td><td>${esc(o.customerName)}</td><td>${esc(o.date)}</td><td style="font-weight:600">$${o.total.toFixed(2)}</td>
            <td><select class="form-select" style="width:auto;padding:5px 10px;font-size:12.5px" data-order-status="${esc(o.id)}">${['Processing', 'Shipped', 'Delivered', 'Cancelled'].map((s) => `<option value="${s}" ${o.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select></td>
            <td style="text-align:right"><button type="button" class="btn btn-secondary btn-sm" data-view-order="${esc(o.id)}">View Order</button></td>
          </tr>`).join('')}
        </tbody></table></div>
      `;
    } else if (state.route.name === 'admin-customers') {
      body = `
        <div class="table-wrap"><table class="data-table"><thead><tr><th>Customer</th><th>Email</th><th>Registered</th><th>Orders</th><th>Account Status</th><th style="text-align:right">Actions</th></tr></thead><tbody>
          ${state.customers.map((c) => `<tr>
            <td style="font-weight:600;color:var(--navy-900)">${esc(c.name)}</td><td>${esc(c.email)}</td><td>${esc(c.registeredAt)}</td><td>${c.ordersCount}</td>
            <td>${badge(c.status)}</td>
            <td style="text-align:right"><button type="button" class="btn btn-secondary btn-sm" data-toggle-cust="${c.id}">${c.status === 'Active' ? 'Suspend' : 'Activate'}</button></td>
          </tr>`).join('')}
        </tbody></table></div>
      `;
    } else if (state.route.name === 'admin-inventory') {
      const alerts = state.products.filter((p) => p.stock <= 6).length;
      body = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px">
          <p style="margin:0;color:var(--text-muted);font-size:14px">Monitor real-time warehouse stock levels and replenish low-stock SKUs.</p>
          <span class="badge badge-warning">${alerts} items need attention</span>
        </div>
        <div class="table-wrap"><table class="data-table"><thead><tr><th>SKU</th><th>Product</th><th>Status</th><th>Quantity</th><th style="text-align:right">Action</th></tr></thead><tbody>
          ${state.products.map((p) => `<tr>
            <td style="font-family:monospace;font-weight:600">${esc(p.sku)}</td>
            <td style="font-weight:600;color:var(--navy-900)">${esc(p.name)}</td>
            <td>${badge(p.stock <= 0 ? 'Out of Stock' : p.stock <= 6 ? 'Low Stock' : 'Healthy')}</td>
            <td><input type="number" min="0" class="form-input" style="width:92px;padding:6px 10px" id="inv-${p.id}" value="${p.stock}" /></td>
            <td style="text-align:right"><button type="button" class="btn btn-primary btn-sm" data-save-inv="${p.id}">Save</button></td>
          </tr>`).join('')}
        </tbody></table></div>
      `;
    }

    return `
      <div class="admin-layout">
        <aside class="admin-sidebar ${state.adminMobileOpen ? 'is-mobile-open' : ''}">
          <div style="display:flex;align-items:center;justify-content:space-between;padding:4px 6px">
            <div style="display:flex;align-items:center;gap:10px">
              <span class="brand-mark">${icon('bag', 18)}</span>
              <div><div style="font-weight:700;font-size:16px;line-height:1.1">ShopSphere</div><div style="font-size:11px;color:rgba(255,255,255,0.65)">Admin Portal</div></div>
            </div>
          </div>
          <nav class="admin-nav-list">${navItems.map(([id, label, ic]) => `<button type="button" class="admin-nav-btn ${state.route.name === id ? 'is-active' : ''}" data-nav="${id}">${icon(ic, 17)}<span>${label}</span></button>`).join('')}</nav>
          <div style="padding-top:14px;border-top:1px solid rgba(255,255,255,0.12)">
            <button type="button" class="admin-nav-btn" style="background:rgba(255,255,255,0.08);color:#fff" data-nav="home">${icon('arrow-left', 16)}<span>View Storefront</span></button>
          </div>
        </aside>
        <div class="admin-main">
          <header class="admin-topbar">
            <div style="display:flex;align-items:center;gap:12px">
              <button type="button" class="btn btn-secondary btn-sm mobile-menu-toggle" style="color:var(--navy-900);border-color:var(--border-mid)" data-action="toggle-admin-menu">${icon('menu', 17)}</button>
              <h1 style="margin:0;font-size:22px;color:var(--navy-900)">${titles[state.route.name] || 'Dashboard Overview'}</h1>
            </div>
            <div style="display:flex;align-items:center;gap:10px">
              <div style="text-align:right;font-size:13px"><div style="font-weight:600;color:var(--navy-900)">Alex Mercer</div><div style="font-size:11.5px;color:var(--text-muted)">Store Admin</div></div>
              <div style="width:36px;height:36px;border-radius:9999px;background:var(--navy-100);color:var(--navy-900);display:grid;place-items:center;font-weight:700;font-size:13px">AM</div>
            </div>
          </header>
          <div class="admin-content">${body}</div>
        </div>
      </div>
    `;
  }

  function renderModalsAndToasts() {
    let html = '';
    if (state.modal?.type === 'order') {
      const o = state.modal.order;
      html += `
        <div class="modal-backdrop"><div class="modal-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
            <h2 style="margin:0;font-size:19px;color:var(--navy-900)">Order ${esc(o.id)}</h2>${badge(o.status)}
          </div>
          <p style="font-size:13.5px;color:var(--text-secondary)"><strong>Customer:</strong> ${esc(o.customerName)} (${esc(o.customerEmail)})<br/><strong>Shipping:</strong> ${esc(o.address.street)}, ${esc(o.address.city)} ${esc(o.address.postalCode)}</p>
          <div style="display:grid;gap:8px;border-top:1px solid var(--border-light);padding-top:12px">${o.items.map((i) => `<div style="display:flex;justify-content:space-between;font-size:13.5px"><span>${esc(i.name)} &times; ${i.quantity}</span><strong>$${(i.price * i.quantity).toFixed(2)}</strong></div>`).join('')}</div>
          <div class="summary-total"><span>Total</span><span>$${o.total.toFixed(2)}</span></div>
          <div style="display:flex;justify-content:flex-end;margin-top:18px"><button type="button" class="btn btn-primary" data-action="close-modal">Close</button></div>
        </div></div>
      `;
    } else if (state.modal?.type === 'product') {
      const p = state.modal.product || { id: null, name: '', sku: '', categoryId: state.categories[0]?.id, price: '', stock: '10' };
      html += `
        <div class="modal-backdrop"><div class="modal-panel">
          <h2 style="margin:0 0 16px;font-size:19px;color:var(--navy-900)">${p.id ? 'Edit Product' : 'Add Product'}</h2>
          <form data-form="adm-product">
            <input type="hidden" id="mp-id" value="${p.id || ''}" />
            <div class="form-field"><label class="form-label">Product Name</label><input class="form-input" id="mp-name" value="${esc(p.name)}" required /></div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
              <div class="form-field"><label class="form-label">SKU</label><input class="form-input" id="mp-sku" value="${esc(p.sku)}" /></div>
              <div class="form-field"><label class="form-label">Category</label><select class="form-select" id="mp-cat">${state.categories.map((c) => `<option value="${c.id}" ${p.categoryId === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></div>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
              <div class="form-field"><label class="form-label">Price ($)</label><input type="number" step="0.01" class="form-input" id="mp-price" value="${esc(p.price)}" required /></div>
              <div class="form-field"><label class="form-label">Stock</label><input type="number" class="form-input" id="mp-stock" value="${esc(p.stock)}" required /></div>
            </div>
            <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:16px">
              <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
              <button type="submit" class="btn btn-primary">${p.id ? 'Save Changes' : 'Create Product'}</button>
            </div>
          </form>
        </div></div>
      `;
    } else if (state.modal?.type === 'category') {
      const c = state.modal.category || { id: null, name: '', description: '' };
      html += `
        <div class="modal-backdrop"><div class="modal-panel" style="max-width:440px">
          <h2 style="margin:0 0 16px;font-size:19px;color:var(--navy-900)">${c.id ? 'Edit Category' : 'Add Category'}</h2>
          <form data-form="adm-category">
            <input type="hidden" id="mc-id" value="${c.id || ''}" />
            <div class="form-field"><label class="form-label">Category Name</label><input class="form-input" id="mc-name" value="${esc(c.name)}" required /></div>
            <div class="form-field"><label class="form-label">Description</label><textarea class="form-textarea" rows="3" id="mc-desc">${esc(c.description)}</textarea></div>
            <div style="display:flex;justify-content:flex-end;gap:10px"><button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button><button type="submit" class="btn btn-primary">Save Category</button></div>
          </form>
        </div></div>
      `;
    }

    if (state.confirmDialog) {
      const d = state.confirmDialog;
      html += `
        <div class="modal-backdrop"><div class="modal-panel" style="max-width:420px">
          <h3 style="margin:0 0 10px;color:var(--navy-900)">${esc(d.title)}</h3>
          <p style="margin:0 0 20px;color:var(--text-secondary);font-size:14px">${esc(d.message)}</p>
          <div style="display:flex;justify-content:flex-end;gap:10px">
            <button type="button" class="btn btn-secondary" data-action="close-confirm">Cancel</button>
            <button type="button" class="btn btn-danger" data-action="run-confirm">${esc(d.confirmLabel || 'Delete')}</button>
          </div>
        </div></div>
      `;
    }

    if (state.toasts.length) {
      html += `<div class="toast-stack">${state.toasts.map((t) => `<div class="toast toast--${t.tone}">${icon(t.tone === 'danger' ? 'alert' : 'check', 16)}<span>${esc(t.message)}</span></div>`).join('')}</div>`;
    }
    return html;
  }

  function render() {
    const root = document.getElementById('app');
    let page = '';
    const r = state.route.name;

    if (r === 'unauthorized') {
      page = `<main class="auth-shell"><div class="auth-card" style="text-align:center"><div style="width:54px;height:54px;margin:0 auto 14px;border-radius:14px;background:var(--danger-100);color:var(--danger-600);display:grid;place-items:center">${icon('lock', 26)}</div><h1 style="margin:0 0 8px;font-size:22px;color:var(--navy-900)">Unauthorized Access</h1><p style="margin:0 0 22px;color:var(--text-muted);font-size:14px">You need Store Administrator permissions to access the Admin Dashboard.</p><div style="display:grid;gap:10px"><button type="button" class="btn btn-primary btn-block" data-action="admin-portal">Sign In as Demo Admin</button><button type="button" class="btn btn-secondary btn-block" data-nav="home">Return to Storefront</button></div></div></main>`;
    } else if (r.startsWith('admin-')) {
      page = renderAdminShell();
    } else {
      const showHeader = r !== 'checkout';
      const showFooter = r !== 'checkout' && r !== 'login' && r !== 'register';
      let content = '';
      if (r === 'catalog') content = renderCatalog();
      else if (r === 'product-details') content = renderPdp();
      else if (r === 'cart') content = renderCart();
      else if (r === 'checkout') content = renderCheckout();
      else if (r === 'order-confirmation') content = renderConfirmation();
      else if (r === 'my-orders') content = renderMyOrders();
      else if (r === 'login') content = renderLogin();
      else if (r === 'register') content = renderRegister();
      else content = renderHome();
      page = `${showHeader ? renderHeader() : ''}${content}${showFooter ? renderFooter() : ''}`;
    }

    root.innerHTML = page + renderModalsAndToasts();
  }

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-nav],[data-cat],[data-action],[data-page],[data-thumb],[data-cart-dec],[data-cart-inc],[data-cart-rm],[data-view-order],[data-cancel-order],[data-adm-edit-prod],[data-adm-del-prod],[data-adm-edit-cat],[data-adm-del-cat],[data-toggle-cust],[data-save-inv]');
    if (!el) return;

    if (el.dataset.nav) return navigate(el.dataset.nav);
    if (el.dataset.cat) return openCatalog(el.dataset.cat, '');
    if (el.dataset.page) { state.page = Number(el.dataset.page); return render(); }
    if (el.dataset.thumb !== undefined) { state.pdpThumbIdx = Number(el.dataset.thumb); return render(); }
    if (el.dataset.cartDec) {
      const id = Number(el.dataset.cartDec);
      const item = state.cart.find((i) => i.productId === id);
      if (item) {
        if (item.quantity <= 1) state.cart = state.cart.filter((i) => i.productId !== id);
        else item.quantity -= 1;
      }
      return render();
    }
    if (el.dataset.cartInc) {
      const id = Number(el.dataset.cartInc);
      const item = state.cart.find((i) => i.productId === id);
      const p = state.products.find((x) => x.id === id);
      if (item && p && item.quantity < p.stock) item.quantity += 1;
      return render();
    }
    if (el.dataset.cartRm) {
      const id = Number(el.dataset.cartRm);
      state.cart = state.cart.filter((i) => i.productId !== id);
      return notify('Item removed from cart.', 'info');
    }
    if (el.dataset.viewOrder) {
      const o = state.orders.find((x) => x.id === el.dataset.viewOrder);
      if (o) { state.modal = { type: 'order', order: o }; render(); }
      return;
    }
    if (el.dataset.cancelOrder) {
      const o = state.orders.find((x) => x.id === el.dataset.cancelOrder);
      if (o) o.status = 'Cancelled';
      return notify(`Order ${el.dataset.cancelOrder} has been cancelled.`, 'info');
    }
    if (el.dataset.admEditProd) {
      const p = state.products.find((x) => x.id === Number(el.dataset.admEditProd));
      if (p) { state.modal = { type: 'product', product: p }; render(); }
      return;
    }
    if (el.dataset.admDelProd) {
      const id = Number(el.dataset.admDelProd);
      const p = state.products.find((x) => x.id === id);
      state.confirmDialog = {
        title: 'Delete Product',
        message: `Are you sure you want to delete "${p?.name}" from the catalog?`,
        confirmLabel: 'Delete Product',
        onConfirm: () => {
          state.products = state.products.filter((x) => x.id !== id);
          state.confirmDialog = null;
          notify(`Deleted "${p?.name}".`, 'info');
        },
      };
      return render();
    }
    if (el.dataset.admEditCat) {
      const c = state.categories.find((x) => x.id === el.dataset.admEditCat);
      if (c) { state.modal = { type: 'category', category: c }; render(); }
      return;
    }
    if (el.dataset.admDelCat) {
      const id = el.dataset.admDelCat;
      const c = state.categories.find((x) => x.id === id);
      state.confirmDialog = {
        title: 'Delete Category',
        message: `Delete "${c?.name}"?`,
        confirmLabel: 'Delete Category',
        onConfirm: () => {
          state.categories = state.categories.filter((x) => x.id !== id);
          state.confirmDialog = null;
          notify(`Deleted "${c?.name}".`, 'info');
        },
      };
      return render();
    }
    if (el.dataset.toggleCust) {
      const c = state.customers.find((x) => x.id === el.dataset.toggleCust);
      if (c) c.status = c.status === 'Active' ? 'Suspended' : 'Active';
      return notify('Customer account status updated.', 'info');
    }
    if (el.dataset.saveInv) {
      const id = Number(el.dataset.saveInv);
      const val = Math.max(0, Number(document.getElementById(`inv-${id}`)?.value || 0));
      const p = state.products.find((x) => x.id === id);
      if (p) { p.stock = val; p.status = val === 0 ? 'OUT_OF_STOCK' : 'ACTIVE'; }
      return notify('Inventory stock level saved.', 'success');
    }

    switch (el.dataset.action) {
      case 'view-product': return navigate('product-details', { productId: Number(el.dataset.id) });
      case 'add-cart': return addToCart(Number(el.dataset.id), 1);
      case 'pdp-dec': if (state.pdpQty > 1) state.pdpQty -= 1; return render();
      case 'pdp-inc': state.pdpQty += 1; return render();
      case 'pdp-add': return addToCart(Number(el.dataset.id), state.pdpQty);
      case 'toggle-mobile-menu': state.mobileMenuOpen = !state.mobileMenuOpen; return render();
      case 'toggle-admin-menu': state.adminMobileOpen = !state.adminMobileOpen; return render();
      case 'admin-portal':
        state.user = { id: 'ADMIN-01', name: 'Alex Mercer', role: 'ADMIN' };
        notify('Signed in as Store Admin.', 'success');
        return navigate('admin-overview');
      case 'demo-customer':
        state.user = { id: 'CUST-101', name: 'Maya Lin', role: 'CUSTOMER', email: 'maya.lin@example.com' };
        notify('Welcome back, Maya Lin!', 'success');
        return navigate('home');
      case 'logout':
        state.user = null;
        notify('You have been signed out.', 'info');
        return navigate('home');
      case 'reset-filters':
        state.selectedCategory = 'ALL'; state.searchQuery = ''; state.priceRange = 'ALL'; state.inStockOnly = false; state.page = 1;
        return render();
      case 'toggle-loading': state.previewLoading = !state.previewLoading; return render();
      case 'toggle-empty-cart': state.previewEmptyCart = !state.previewEmptyCart; return render();
      case 'prev-bad-login':
        state.authMsg = { tone: 'danger', text: 'Invalid email address or password. Please check your credentials and try again.' };
        return render();
      case 'prev-ok-login':
        state.authMsg = { tone: 'success', text: 'Signed in successfully! Redirecting to your ShopSphere storefront...' };
        return render();
      case 'prev-reg-err':
        state.regForm = { fullName: '', email: 'not-an-email', password: '123', confirmPassword: '456' };
        state.regErrors = { fullName: 'Full name is required.', email: 'Please enter a valid email address.', password: 'Password must be at least 8 characters.', confirmPassword: 'Passwords do not match.' };
        return render();
      case 'preview-checkout-err':
        state.checkoutAddress = { fullName: '', street: '', city: '', postalCode: '', phone: '' };
        state.checkoutErrors = { fullName: 'Required', street: 'Required', city: 'Required', postalCode: 'Required', phone: 'Required' };
        state.checkoutBannerError = 'Please complete all required delivery address fields before placing your order.';
        return render();
      case 'pay-select': state.checkoutPayment = el.value; return render();
      case 'adm-add-prod': state.modal = { type: 'product', product: null }; return render();
      case 'adm-add-cat': state.modal = { type: 'category', category: null }; return render();
      case 'close-modal': state.modal = null; return render();
      case 'close-confirm': state.confirmDialog = null; return render();
      case 'run-confirm': if (state.confirmDialog?.onConfirm) state.confirmDialog.onConfirm(); return;
    }
  });

  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset.filter === 'cat') { state.selectedCategory = t.value; state.page = 1; render(); }
    if (t.dataset.filter === 'price') { state.priceRange = t.value; state.page = 1; render(); }
    if (t.dataset.filter === 'instock') { state.inStockOnly = t.checked; state.page = 1; render(); }
    if (t.dataset.filter === 'sort') { state.sortBy = t.value; render(); }
    if (t.dataset.orderStatus) {
      const o = state.orders.find((x) => x.id === t.dataset.orderStatus);
      if (o) { o.status = t.value; notify(`Order ${o.id} marked as ${t.value}.`, 'success'); }
    }
  });

  document.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.target.dataset.form;
    if (form === 'header-search') {
      const q = document.getElementById('header-search-input')?.value || '';
      return openCatalog('ALL', q);
    }
    if (form === 'mobile-search') {
      const q = document.getElementById('mobile-search-input')?.value || '';
      return openCatalog('ALL', q);
    }
    if (form === 'login') {
      const email = document.getElementById('login-email')?.value || '';
      const pass = document.getElementById('login-password')?.value || '';
      state.loginForm.email = email; state.loginForm.password = pass;
      if (!email.trim() || !pass.trim()) {
        state.authMsg = { tone: 'danger', text: 'Please enter both your email address and password.' };
        return render();
      }
      state.user = { id: 'CUST-101', name: email.split('@')[0], email, role: 'CUSTOMER' };
      notify(`Welcome back, ${state.user.name}!`, 'success');
      return navigate('home');
    }
    if (form === 'register') {
      const f = {
        fullName: document.getElementById('reg-name')?.value || '',
        email: document.getElementById('reg-email')?.value || '',
        password: document.getElementById('reg-pass')?.value || '',
        confirmPassword: document.getElementById('reg-confirm')?.value || '',
      };
      state.regForm = f;
      const err = {};
      if (!f.fullName.trim()) err.fullName = 'Full name is required.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) err.email = 'Please enter a valid email address.';
      if (f.password.length < 8) err.password = 'Password must be at least 8 characters.';
      if (f.confirmPassword !== f.password) err.confirmPassword = 'Passwords do not match.';
      state.regErrors = err;
      if (Object.keys(err).length === 0) {
        state.regSuccess = true;
        state.user = { id: 'CUST-NEW', name: f.fullName, email: f.email, role: 'CUSTOMER' };
        notify('Account created successfully!', 'success');
      }
      return render();
    }
    if (form === 'checkout') {
      const a = {
        fullName: document.getElementById('chk-fullName')?.value || '',
        street: document.getElementById('chk-street')?.value || '',
        city: document.getElementById('chk-city')?.value || '',
        postalCode: document.getElementById('chk-postalCode')?.value || '',
        phone: document.getElementById('chk-phone')?.value || '',
      };
      state.checkoutAddress = a;
      const err = {};
      Object.keys(a).forEach((k) => { if (!a[k].trim()) err[k] = 'This field is required.'; });
      state.checkoutErrors = err;
      if (Object.keys(err).length > 0) {
        state.checkoutBannerError = 'Please complete all required delivery address fields before placing your order.';
        return render();
      }
      state.checkoutBannerError = '';
      const items = cartDetailed();
      const sub = cartSubtotal();
      const tax = Number((sub * 0.08).toFixed(2));
      const ship = sub >= 100 ? 0 : 12;
      const total = Number((sub + tax + ship).toFixed(2));
      const order = {
        id: `#ORD-${8585 + state.orders.length}`,
        customerName: a.fullName,
        customerEmail: state.user?.email || 'maya.lin@example.com',
        date: 'Dec 18, 2026',
        status: 'Processing',
        paymentMethod: state.checkoutPayment === 'card' ? 'Visa ending in 4242 (Simulated)' : 'Cash on Delivery',
        address: a,
        items: items.map((i) => ({ productId: i.product.id, name: i.product.name, price: i.product.price, quantity: i.quantity })),
        subtotal: sub, tax, shipping: ship, total,
      };
      state.orders.unshift(order);
      state.lastOrder = order;
      state.cart = [];
      notify(`Order ${order.id} placed successfully!`, 'success');
      return navigate('order-confirmation');
    }
    if (form === 'adm-product') {
      const id = document.getElementById('mp-id')?.value;
      const name = document.getElementById('mp-name')?.value.trim();
      const sku = document.getElementById('mp-sku')?.value.trim();
      const catId = document.getElementById('mp-cat')?.value;
      const price = Number(document.getElementById('mp-price')?.value || 0);
      const stock = Number(document.getElementById('mp-stock')?.value || 0);
      const cat = state.categories.find((c) => c.id === catId);
      if (id) {
        const p = state.products.find((x) => x.id === Number(id));
        if (p) Object.assign(p, { name, sku, categoryId: catId, categoryName: cat?.name || p.categoryName, price, stock, status: stock <= 0 ? 'OUT_OF_STOCK' : 'ACTIVE' });
        notify(`Updated "${name}".`, 'success');
      } else {
        const nextId = Math.max(0, ...state.products.map((x) => x.id)) + 1;
        state.products.unshift({
          id: nextId, sku: sku || `SS-PRD-${nextId + 100}`, name, categoryId: catId, categoryName: cat?.name || 'General',
          price, compareAtPrice: null, rating: 4.8, reviewCount: 1, stock, popularity: 80, featured: false, bestSeller: false, specialOffer: false,
          status: stock <= 0 ? 'OUT_OF_STOCK' : 'ACTIVE', image: './images/headphones.jpg', gallery: ['./images/headphones.jpg'],
          description: 'Precision-crafted hardware.', specs: [{ label: 'SKU', value: sku || `SS-PRD-${nextId + 100}` }],
        });
        notify(`Added "${name}" to catalog.`, 'success');
      }
      state.modal = null;
      return render();
    }
    if (form === 'adm-category') {
      const id = document.getElementById('mc-id')?.value;
      const name = document.getElementById('mc-name')?.value.trim();
      const description = document.getElementById('mc-desc')?.value.trim();
      if (id) {
        const c = state.categories.find((x) => x.id === id);
        if (c) Object.assign(c, { name, description });
        notify(`Updated "${name}".`, 'success');
      } else {
        state.categories.push({ id: `cat-${Date.now()}`, name, slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), description, icon: 'tag' });
        notify(`Created "${name}".`, 'success');
      }
      state.modal = null;
      return render();
    }
  });

  render();
})();
