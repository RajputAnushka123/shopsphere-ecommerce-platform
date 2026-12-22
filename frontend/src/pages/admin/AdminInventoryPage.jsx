import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Button, StatusBadge } from '../../components/UI';

export function AdminInventoryPage() {
  const { products, updateInventory } = useStore();
  const [drafts, setDrafts] = useState({});

  const alertCount = products.filter((p) => p.stock <= 6).length;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
        <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: 14 }}>
          Monitor real-time warehouse stock levels and replenish low-stock SKUs.
        </p>
        <span className="badge badge-warning">{alertCount} items need attention</span>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>SKU</th>
              <th>Product</th>
              <th>Status</th>
              <th>Quantity</th>
              <th style={{ textAlign: 'right' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => {
              const value = drafts[product.id] !== undefined ? drafts[product.id] : product.stock;
              const status =
                product.stock <= 0 ? 'Out of Stock' : product.stock <= 6 ? 'Low Stock' : 'Healthy';

              return (
                <tr key={product.id}>
                  <td style={{ fontFamily: 'monospace', fontWeight: 600 }}>{product.sku}</td>
                  <td style={{ fontWeight: 600, color: 'var(--navy-900)' }}>{product.name}</td>
                  <td>
                    <StatusBadge status={status} />
                  </td>
                  <td>
                    <input
                      type="number"
                      min="0"
                      className="form-input"
                      style={{ width: 92, padding: '6px 10px' }}
                      value={value}
                      onChange={(e) =>
                        setDrafts((prev) => ({ ...prev, [product.id]: e.target.value }))
                      }
                      aria-label={`Stock quantity for ${product.name}`}
                    />
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <Button
                      size="sm"
                      onClick={() => updateInventory(product.id, value)}
                    >
                      Save
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
