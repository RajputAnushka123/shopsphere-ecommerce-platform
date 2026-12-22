import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Button, StatusBadge } from '../../components/UI';

export function AdminCustomersPage() {
  const { customers, toggleCustomerStatus } = useStore();
  const [selected, setSelected] = useState(null);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
        <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: 14 }}>
          Registered customer profiles, order history counts, and account status.
        </p>
        <span style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--navy-900)' }}>
          {customers.length} active sample accounts
        </span>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Email</th>
              <th>Registered</th>
              <th>Orders</th>
              <th>Account Status</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c.id}>
                <td style={{ fontWeight: 600, color: 'var(--navy-900)' }}>{c.name}</td>
                <td>{c.email}</td>
                <td>{c.registeredAt}</td>
                <td>{c.ordersCount}</td>
                <td>
                  <StatusBadge status={c.status} />
                </td>
                <td style={{ textAlign: 'right' }}>
                  <div style={{ display: 'inline-flex', gap: 8 }}>
                    <Button variant="secondary" size="sm" onClick={() => setSelected(c)}>
                      Details
                    </Button>
                    <Button
                      variant={c.status === 'Active' ? 'danger-outline' : 'secondary'}
                      size="sm"
                      onClick={() => toggleCustomerStatus(c.id)}
                    >
                      {c.status === 'Active' ? 'Suspend' : 'Activate'}
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-panel" style={{ maxWidth: 440 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h2 style={{ margin: 0, fontSize: 19, color: 'var(--navy-900)' }}>{selected.name}</h2>
              <StatusBadge status={selected.status} />
            </div>
            <div style={{ display: 'grid', gap: 8, fontSize: 13.5, color: 'var(--text-secondary)' }}>
              <div><strong>Customer ID:</strong> {selected.id}</div>
              <div><strong>Email:</strong> {selected.email}</div>
              <div><strong>Registered:</strong> {selected.registeredAt}</div>
              <div><strong>Total Orders:</strong> {selected.ordersCount}</div>
              <div><strong>Phone:</strong> {selected.phone || 'Not provided'}</div>
              <div><strong>Address:</strong> {selected.address || 'Not provided'}</div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 20 }}>
              <Button onClick={() => setSelected(null)}>Close</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
