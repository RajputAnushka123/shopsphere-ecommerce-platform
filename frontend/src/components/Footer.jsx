import React from 'react';
import { useStore } from '../context/StoreContext';
import { Icon } from './Icons';

export function Footer() {
  const { navigate, openCatalog } = useStore();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <span className="brand-mark brand-mark--navy">
                <Icon name="bag" size={17} />
              </span>
              <strong style={{ fontSize: 17, color: 'var(--navy-900)' }}>ShopSphere</strong>
            </div>
            <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-muted)', maxWidth: 280 }}>
              Modern retail platform for curated electronics, workspace tools, and everyday carry.
            </p>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <div className="footer-links">
              <button type="button" onClick={() => navigate('home')}>About Us</button>
              <button type="button" onClick={() => openCatalog({ categoryId: 'ALL' })}>Catalog</button>
              <button type="button" onClick={() => openCatalog({ categoryId: 'SPECIAL_OFFERS' })}>
                Special Offers
              </button>
            </div>
          </div>

          <div className="footer-col">
            <h4>Customer Help</h4>
            <div className="footer-links">
              <button type="button" onClick={() => navigate('my-orders')}>Order Tracking</button>
              <button type="button" onClick={() => navigate('cart')}>Shipping &amp; Returns</button>
              <button type="button" onClick={() => navigate('login')}>Account Support</button>
            </div>
          </div>

          <div className="footer-col">
            <h4>Connect</h4>
            <div className="footer-links">
              <span>support@shopsphere.com</span>
              <span>Mon–Fri, 9am–6pm PST</span>
              <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
                <span className="badge badge-neutral">X / Twitter</span>
                <span className="badge badge-neutral">Instagram</span>
                <span className="badge badge-neutral">LinkedIn</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; 2026 ShopSphere Inc. All rights reserved.</span>
          <span>Privacy Policy &middot; Terms of Service &middot; Accessibility</span>
        </div>
      </div>
    </footer>
  );
}
