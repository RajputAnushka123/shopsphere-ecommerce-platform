import React from 'react';
import { useStore } from '../context/StoreContext';
import { Icon } from './Icons';

export function AdminSidebar({ mobileOpen, onCloseMobile }) {
  const { route, navigate } = useStore();

  const navItems = [
    { id: 'admin-overview', label: 'Overview', icon: 'layout' },
    { id: 'admin-products', label: 'Products', icon: 'box' },
    { id: 'admin-categories', label: 'Categories', icon: 'tag' },
    { id: 'admin-orders', label: 'Orders', icon: 'receipt' },
    { id: 'admin-customers', label: 'Customers', icon: 'users' },
    { id: 'admin-inventory', label: 'Inventory', icon: 'layers' },
  ];

  const handleNav = (id) => {
    navigate(id);
    if (onCloseMobile) onCloseMobile();
  };

  return (
    <aside className={`admin-sidebar ${mobileOpen ? 'is-mobile-open' : ''}`}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '4px 6px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span className="brand-mark">
            <Icon name="bag" size={18} />
          </span>
          <div>
            <div style={{ fontWeight: 700, fontSize: 16, lineHeight: 1.1 }}>ShopSphere</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.65)' }}>Admin Portal</div>
          </div>
        </div>
        {mobileOpen && (
          <button
            type="button"
            onClick={onCloseMobile}
            style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}
            aria-label="Close admin navigation"
          >
            <Icon name="x" size={18} />
          </button>
        )}
      </div>

      <nav className="admin-nav-list" aria-label="Admin Navigation">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`admin-nav-btn ${route.name === item.id ? 'is-active' : ''}`}
            onClick={() => handleNav(item.id)}
          >
            <Icon name={item.icon} size={17} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div style={{ paddingTop: 14, borderTop: '1px solid rgba(255,255,255,0.12)' }}>
        <button
          type="button"
          className="admin-nav-btn"
          style={{ background: 'rgba(255,255,255,0.08)', color: '#fff' }}
          onClick={() => {
            navigate('home');
            if (onCloseMobile) onCloseMobile();
          }}
        >
          <Icon name="arrow-left" size={16} />
          <span>View Storefront</span>
        </button>
      </div>
    </aside>
  );
}
