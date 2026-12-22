import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Icon } from './Icons';
import { SearchBar } from './SearchBar';

export function Header() {
  const {
    route,
    navigate,
    openCatalog,
    categories,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    cartCount,
    user,
    logout,
    login,
  } = useStore();

  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSearchSubmit = (q) => {
    openCatalog({ categoryId: 'ALL', query: q });
    setMobileOpen(false);
  };

  const handleAdminSwitch = () => {
    if (user?.role === 'ADMIN') {
      navigate('admin-overview');
    } else {
      login({ email: 'admin@shopsphere.com', role: 'ADMIN' });
    }
    setMobileOpen(false);
  };

  return (
    <header className="site-header">
      <div className="header-main">
        <div className="container header-main-inner">
          <button
            type="button"
            className="brand-logo"
            onClick={() => navigate('home')}
            aria-label="ShopSphere Home"
          >
            <span className="brand-mark">
              <Icon name="bag" size={18} />
            </span>
            <span>ShopSphere</span>
          </button>

          <div className="header-search">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              onSubmit={handleSearchSubmit}
            />
          </div>

          <div className="header-actions">
            <button
              type="button"
              className="header-btn header-btn--pill header-btn--desktop"
              onClick={handleAdminSwitch}
            >
              <Icon name="shield" size={15} />
              <span>Admin</span>
            </button>

            {user ? (
              <>
                <button
                  type="button"
                  className="header-btn header-btn--desktop"
                  onClick={() => navigate('my-orders')}
                >
                  <Icon name="user" size={15} />
                  <span>{user.name}</span>
                </button>
                <button
                  type="button"
                  className="header-btn header-btn--desktop"
                  onClick={logout}
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  className="header-btn header-btn--desktop"
                  onClick={() => navigate('login')}
                >
                  <Icon name="user" size={15} />
                  <span>Sign In</span>
                </button>
                <button
                  type="button"
                  className="header-btn header-btn--solid header-btn--desktop"
                  onClick={() => navigate('register')}
                >
                  Register
                </button>
              </>
            )}

            <button
              type="button"
              className="header-btn header-btn--desktop"
              onClick={() => navigate('my-orders')}
            >
              My Orders
            </button>

            <button
              type="button"
              className="cart-btn"
              onClick={() => navigate('cart')}
              aria-label={`Shopping Cart with ${cartCount} items`}
            >
              <Icon name="cart" size={17} />
              <span className="cart-badge">{cartCount}</span>
            </button>

            <button
              type="button"
              className="mobile-menu-toggle"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              <Icon name={mobileOpen ? 'x' : 'menu'} size={19} />
            </button>
          </div>
        </div>
      </div>

      <nav className="header-subnav" aria-label="Product Categories">
        <div className="container subnav-inner">
          <button
            type="button"
            className={`subnav-link ${
              route.name === 'catalog' && selectedCategory === 'ALL' ? 'is-active' : ''
            }`}
            onClick={() => openCatalog({ categoryId: 'ALL', query: '' })}
          >
            All Products
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`subnav-link ${
                route.name === 'catalog' && selectedCategory === cat.id ? 'is-active' : ''
              }`}
              onClick={() => openCatalog({ categoryId: cat.id, query: '' })}
            >
              {cat.name}
            </button>
          ))}
          <button
            type="button"
            className={`subnav-link ${
              route.name === 'catalog' && selectedCategory === 'SPECIAL_OFFERS' ? 'is-active' : ''
            }`}
            onClick={() => openCatalog({ categoryId: 'SPECIAL_OFFERS', query: '' })}
          >
            Special Offers
          </button>
        </div>
      </nav>

      <div className={`mobile-drawer ${mobileOpen ? 'is-open' : ''}`}>
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          onSubmit={handleSearchSubmit}
        />
        <div className="mobile-drawer-links">
          <button
            type="button"
            className="header-btn"
            onClick={() => {
              openCatalog({ categoryId: 'ALL', query: '' });
              setMobileOpen(false);
            }}
          >
            All Products
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className="header-btn"
              onClick={() => {
                openCatalog({ categoryId: cat.id, query: '' });
                setMobileOpen(false);
              }}
            >
              {cat.name}
            </button>
          ))}
          <button
            type="button"
            className="header-btn"
            onClick={() => {
              navigate('my-orders');
              setMobileOpen(false);
            }}
          >
            My Orders
          </button>
          {user ? (
            <button
              type="button"
              className="header-btn"
              onClick={() => {
                logout();
                setMobileOpen(false);
              }}
            >
              Sign Out ({user.name})
            </button>
          ) : (
            <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
              <button
                type="button"
                className="header-btn header-btn--pill"
                onClick={() => {
                  navigate('login');
                  setMobileOpen(false);
                }}
              >
                Sign In
              </button>
              <button
                type="button"
                className="header-btn header-btn--solid"
                onClick={() => {
                  navigate('register');
                  setMobileOpen(false);
                }}
              >
                Register
              </button>
            </div>
          )}
          <button
            type="button"
            className="header-btn header-btn--pill"
            onClick={handleAdminSwitch}
          >
            <Icon name="shield" size={15} />
            <span>Switch to Admin Portal</span>
          </button>
        </div>
      </div>
    </header>
  );
}
