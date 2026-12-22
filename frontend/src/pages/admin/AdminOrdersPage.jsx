import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Button, StatusBadge } from '../../components/UI';

export function AdminOrdersPage() {
  const { orders, updateOrderStatus } = useStore();
  const [selectedOrder, setSelectedOrder] = useState(null);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
        <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: 14 }}>
          Inspect customer orders and update fulfillment status.
        </p>
        <span style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--navy-900)' }}>
          {orders.length} recent orders
        </span>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Details</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td style={{ fontWeight: 700, color: 'var(--navy-900)' }}>{order.id}</td>
                <td>{order.customerName}</td>
                <td>{order.date}</td>
                <td style={{ fontWeight: 600 }}>${order.total.toFixed(2)}</td>
                <td>
                  <select
                    className="form-select"
                    style={{ width: 'auto', padding: '5px 10px', fontSize: 12.5 }}
                    value={order.status}
                    onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                    aria-label={`Update status for ${order.id}`}
                  >
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </td>
                <td style={{ textAlign: 'right' }}>
                  <Button variant="secondary" size="sm" onClick={() => setSelectedOrder(order)}>
                    View Order
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedOrder && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h2 style={{ margin: 0, fontSize: 19, color: 'var(--navy-900)' }}>
                {selectedOrder.id} &mdash; {selectedOrder.customerName}
              </h2>
              <StatusBadge status={selectedOrder.status} />
            </div>
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 0 }}>
              <strong>Email:</strong> {selectedOrder.customerEmail}
              <br />
              <strong>Delivery:</strong> {selectedOrder.address.street}, {selectedOrder.address.city}{' '}
              {selectedOrder.address.postalCode}
            </p>
            <div style={{ display: 'grid', gap: 8, borderTop: '1px solid var(--border-light)', paddingTop: 12 }}>
              {selectedOrder.items.map((item) => (
                <div key={item.productId} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5 }}>
                  <span>{item.name} &times; {item.quantity}</span>
                  <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                </div>
              ))}
            </div>
            <div className="summary-total">
              <span>Order Total</span>
              <span>${selectedOrder.total.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 18 }}>
              <Button onClick={() => setSelectedOrder(null)}>Close</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
