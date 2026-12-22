import React from 'react';
import { Icon } from './Icons';
import { Button, StatusBadge } from './UI';

export function ProductTable({ products, onEdit, onDelete }) {
  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Status</th>
            <th style={{ textAlign: 'right' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => {
            const stockBadge =
              product.stock <= 0
                ? 'Out of Stock'
                : product.stock <= 6
                ? 'Low Stock'
                : 'Active';

            return (
              <tr key={product.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <img
                      src={product.image}
                      alt={product.name}
                      style={{
                        width: 42,
                        height: 42,
                        borderRadius: 8,
                        objectFit: 'cover',
                        background: 'var(--bg-studio)',
                        flexShrink: 0,
                      }}
                    />
                    <div>
                      <div style={{ fontWeight: 600, color: 'var(--navy-900)' }}>{product.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>SKU: {product.sku}</div>
                    </div>
                  </div>
                </td>
                <td>{product.categoryName}</td>
                <td style={{ fontWeight: 600 }}>${product.price.toFixed(2)}</td>
                <td>{product.stock}</td>
                <td>
                  <StatusBadge status={stockBadge} />
                </td>
                <td style={{ textAlign: 'right' }}>
                  <div style={{ display: 'inline-flex', gap: 8 }}>
                    <Button variant="secondary" size="sm" onClick={() => onEdit(product)}>
                      <Icon name="edit" size={14} />
                      Edit
                    </Button>
                    <Button variant="danger-outline" size="sm" onClick={() => onDelete(product.id)}>
                      <Icon name="trash" size={14} />
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
