import React, { useState } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { AdminSidebar } from './components/AdminSidebar';
import { ConfirmDialog, ToastContainer, UnauthorizedState } from './components/UI';
import { Icon } from './components/Icons';

// Customer Pages
import { HomePage } from './pages/customer/HomePage';
import { RegisterPage } from './pages/customer/RegisterPage';
import { LoginPage } from './pages/customer/LoginPage';
import { ProductListingPage } from './pages/customer/ProductListingPage';
import { ProductDetailsPage } from './pages/customer/ProductDetailsPage';
import { CartPage } from './pages/customer/CartPage';
import { CheckoutPage } from './pages/customer/CheckoutPage';
import { OrderConfirmationPage } from './pages/customer/OrderConfirmationPage';
import { MyOrdersPage } from './pages/customer/MyOrdersPage';

// Admin Pages
import { AdminOverviewPage } from './pages/admin/AdminOverviewPage';
import { AdminProductsPage } from './pages/admin/AdminProductsPage';
import { AdminCategoriesPage } from './pages/admin/AdminCategoriesPage';
import { AdminOrdersPage } from './pages/admin/AdminOrdersPage';
import { AdminCustomersPage } from './pages/admin/AdminCustomersPage';
import { AdminInventoryPage } from './pages/admin/AdminInventoryPage';

const ADMIN_TITLES = {
  'admin-overview': 'Dashboard Overview',
  'admin-products': 'Product Management',
  'admin-categories': 'Category Management',
  'admin-orders': 'Order Management',
  'admin-customers': 'Customer Management',
  'admin-inventory': 'Inventory Management',
};

function ShopSphereShell() {
  const {
    route,
    navigate,
    user,
    login,
    toasts,
    confirmDialog,
    setConfirmDialog,
  } = useStore();

  const [adminMobileOpen, setAdminMobileOpen] = useState(false);
  const isAdminRoute = route.name.startsWith('admin-');

  if (route.name === 'unauthorized') {
    return (
      <>
        <UnauthorizedState
          onSignInAdmin={() => login({ email: 'admin@shopsphere.com', role: 'ADMIN' })}
          onBackHome={() => navigate('home')}
        />
        <ToastContainer toasts={toasts} />
      </>
    );
  }

  if (isAdminRoute) {
    if (user?.role !== 'ADMIN') {
      return (
        <>
          <UnauthorizedState
            onSignInAdmin={() => login({ email: 'admin@shopsphere.com', role: 'ADMIN' })}
            onBackHome={() => navigate('home')}
          />
          <ToastContainer toasts={toasts} />
        </>
      );
    }

    const renderAdminPage = () => {
      switch (route.name) {
        case 'admin-products':
          return <AdminProductsPage />;
        case 'admin-categories':
          return <AdminCategoriesPage />;
        case 'admin-orders':
          return <AdminOrdersPage />;
        case 'admin-customers':
          return <AdminCustomersPage />;
        case 'admin-inventory':
          return <AdminInventoryPage />;
        case 'admin-overview':
        default:
          return <AdminOverviewPage />;
      }
    };

    return (
      <div className="admin-layout">
        <AdminSidebar
          mobileOpen={adminMobileOpen}
          onCloseMobile={() => setAdminMobileOpen(false)}
        />
        <div className="admin-main">
          <header className="admin-topbar">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm mobile-menu-toggle"
                style={{ display: undefined, color: 'var(--navy-900)', borderColor: 'var(--border-mid)' }}
                onClick={() => setAdminMobileOpen(true)}
                aria-label="Open admin menu"
              >
                <Icon name="menu" size={17} />
              </button>
              <h1 style={{ margin: 0, fontSize: 22, color: 'var(--navy-900)' }}>
                {ADMIN_TITLES[route.name] || 'Dashboard Overview'}
              </h1>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ textAlign: 'right', fontSize: 13 }}>
                <div style={{ fontWeight: 600, color: 'var(--navy-900)' }}>{user.name}</div>
                <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Store Admin</div>
              </div>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: '9999px',
                  background: 'var(--navy-100)',
                  color: 'var(--navy-900)',
                  display: 'grid',
                  placeItems: 'center',
                  fontWeight: 700,
                  fontSize: 13,
                }}
              >
                {user.initials || 'SH'}
              </div>
            </div>
          </header>

          <div className="admin-content">{renderAdminPage()}</div>
        </div>

        <ConfirmDialog dialog={confirmDialog} onClose={() => setConfirmDialog(null)} />
        <ToastContainer toasts={toasts} />
      </div>
    );
  }

  const showStoreHeader = route.name !== 'checkout';
  const showFooter = route.name !== 'login' && route.name !== 'register' && route.name !== 'checkout';

  const renderCustomerPage = () => {
    switch (route.name) {
      case 'register':
        return <RegisterPage />;
      case 'login':
        return <LoginPage />;
      case 'catalog':
        return <ProductListingPage />;
      case 'product-details':
        return <ProductDetailsPage productId={route.params?.productId} />;
      case 'cart':
        return <CartPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'order-confirmation':
        return <OrderConfirmationPage />;
      case 'my-orders':
        return <MyOrdersPage />;
      case 'home':
      default:
        return <HomePage />;
    }
  };

  return (
    <>
      {showStoreHeader && <Header />}
      {renderCustomerPage()}
      {showFooter && <Footer />}
      <ConfirmDialog dialog={confirmDialog} onClose={() => setConfirmDialog(null)} />
      <ToastContainer toasts={toasts} />
    </>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <ShopSphereShell />
    </StoreProvider>
  );
}
