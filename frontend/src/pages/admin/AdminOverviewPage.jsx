import React from 'react';
import { useStore } from '../../context/StoreContext';
import { MONTHLY_SALES } from '../../data/mockData';
import { StatusBadge } from '../../components/UI';

export function AdminOverviewPage() {
  const { products, orders, customers, navigate } = useStore();

  const totalSales = orders.reduce((sum, o) => sum + (o.status !== 'Cancelled' ? Number(o.total || 0) : 0), 0);
  const lowStockProducts = products.filter((p) => p.stock <= 6);
  const maxRev = Math.max(...MONTHLY_SALES.map((m) => m.revenue));

  return (
    <div style={{ display: 'grid', gap: 22 }}>
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-label">Total Sales</div>
          <div className="kpi-value">${totalSales.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
          <div className="kpi-delta">Live store revenue</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Total Orders</div>
          <div className="kpi-value">{orders.length}</div>
          <div className="kpi-delta">Active &amp; fulfilled orders</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Total Customers</div>
          <div className="kpi-value">{customers.length}</div>
          <div className="kpi-delta" style={{ color: 'var(--text-muted)' }}>Registered accounts</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Total Products</div>
          <div className="kpi-value">{products.length}</div>
          <div className="kpi-delta" style={{ color: 'var(--warning-700)' }}>
            {lowStockProducts.length} low-stock alerts
          </div>
        </div>
      </div>

      <div className="admin-charts-row">
        <section className="card" style={{ padding: 22 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ margin: 0, fontSize: 16, color: 'var(--navy-900)' }}>
              Monthly Sales Overview
            </h2>
            <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Jul &ndash; Dec 2026</span>
          </div>

          <div className="bar-chart" aria-label="Monthly sales revenue chart">
            {MONTHLY_SALES.map((item) => {
              const pct = Math.round((item.revenue / maxRev) * 100);
              return (
                <div key={item.month} className="bar-col">
                  <div
                    className={`bar-fill ${item.highlight ? 'is-highlight' : ''}`}
                    style={{ height: `${pct}%` }}
                    title={`${item.month}: $${item.revenue.toLocaleString()}`}
                  />
                  <span className="bar-label">{item.month}</span>
                </div>
              );
            })}
          </div>
        </section>

        <section className="card" style={{ padding: 22 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <h2 style={{ margin: 0, fontSize: 16, color: 'var(--navy-900)' }}>Low-Stock Alerts</h2>
            <button
              type="button"
              onClick={() => navigate('admin-inventory')}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--accent-600)',
                fontWeight: 600,
                fontSize: 13,
                cursor: 'pointer',
              }}
            >
              Manage
            </button>
          </div>

          <div style={{ display: 'grid', gap: 12 }}>
            {lowStockProducts.map((p) => (
              <div
                key={p.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  padding: '10px 12px',
                  borderRadius: 10,
                  background: 'var(--bg-page)',
                  border: '1px solid var(--border-light)',
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13.5, color: 'var(--navy-900)' }}>
                    {p.name}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{p.sku}</div>
                </div>
                <span className={`badge ${p.stock === 0 ? 'badge-danger' : 'badge-warning'}`}>
                  {p.stock} left
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="card" style={{ padding: 22 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h2 style={{ margin: 0, fontSize: 16, color: 'var(--navy-900)' }}>Recent Orders</h2>
          <button
            type="button"
            onClick={() => navigate('admin-orders')}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--accent-600)',
              fontWeight: 600,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            View All Orders
          </button>
        </div>

        <div className="table-wrap" style={{ border: 'none' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 4).map((order) => (
                <tr key={order.id}>
                  <td style={{ fontWeight: 700, color: 'var(--navy-900)' }}>{order.id}</td>
                  <td>{order.customerName}</td>
                  <td>{order.date}</td>
                  <td style={{ fontWeight: 600 }}>${order.total.toFixed(2)}</td>
                  <td>
                    <StatusBadge status={order.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
