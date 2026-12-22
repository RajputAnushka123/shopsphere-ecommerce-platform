import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Button, EmptyState, StatusBadge } from '../../components/UI';

export function MyOrdersPage() {
  const { orders, cancelOrder, openCatalog } = useStore();
  const [selectedOrder, setSelectedOrder] = useState(null);

  return (
    <main className="section" style={{ paddingTop: 28 }}>
      <div className="container">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 22 }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 28, color: 'var(--navy-900)' }}>My Orders</h1>
            <p style={{ margin: '4px 0 0', color: 'var(--text-muted)', fontSize: 14 }}>
              Track shipments, inspect receipts, or cancel pending orders.
            </p>
          </div>
          <Button onClick={() => openCatalog({ categoryId: 'ALL' })}>Shop Catalog</Button>
        </div>

        {orders.length === 0 ? (
          <EmptyState
            icon="receipt"
            title="You have no orders yet"
            message="Once you place an order, you can track its shipping status and receipt here."
            actionLabel="Browse Products"
            onAction={() => openCatalog({ categoryId: 'ALL' })}
          />
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Date</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td style={{ fontWeight: 700, color: 'var(--navy-900)' }}>{order.id}</td>
                    <td>{order.date}</td>
                    <td style={{ fontWeight: 600 }}>${order.total.toFixed(2)}</td>
                    <td>
                      <StatusBadge status={order.status} />
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: 8 }}>
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => setSelectedOrder(order)}
                        >
                          View Details
                        </Button>
                        {order.status === 'Processing' && (
                          <Button
                            variant="danger-outline"
                            size="sm"
                            onClick={() => cancelOrder(order.id)}
                          >
                            Cancel Order
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {selectedOrder && (
          <div className="modal-backdrop" role="dialog" aria-modal="true">
            <div className="modal-panel">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <div>
                  <h2 style={{ margin: 0, fontSize: 19, color: 'var(--navy-900)' }}>
                    Order {selectedOrder.id}
                  </h2>
                  <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                    Placed on {selectedOrder.date}
                  </div>
                </div>
                <StatusBadge status={selectedOrder.status} />
              </div>

              <div style={{ marginBottom: 16, fontSize: 13.5, color: 'var(--text-secondary)' }}>
                <strong>Shipping To:</strong> {selectedOrder.address.fullName},{' '}
                {selectedOrder.address.street}, {selectedOrder.address.city}{' '}
                {selectedOrder.address.postalCode}
              </div>

              <div style={{ display: 'grid', gap: 10, borderTop: '1px solid var(--border-light)', paddingTop: 14 }}>
                {selectedOrder.items.map((item) => (
                  <div key={item.productId} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5 }}>
                    <span>
                      {item.name} &times; {item.quantity}
                    </span>
                    <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                  </div>
                ))}
              </div>

              <div className="summary-total">
                <span>Total</span>
                <span>${selectedOrder.total.toFixed(2)}</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 20 }}>
                {selectedOrder.status === 'Processing' && (
                  <Button
                    variant="danger-outline"
                    onClick={() => {
                      cancelOrder(selectedOrder.id);
                      setSelectedOrder(null);
                    }}
                  >
                    Cancel Order
                  </Button>
                )}
                <Button onClick={() => setSelectedOrder(null)}>Close</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
