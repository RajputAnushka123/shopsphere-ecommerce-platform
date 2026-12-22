import React from 'react';
import { useStore } from '../../context/StoreContext';
import { Icon } from '../../components/Icons';
import { Button } from '../../components/UI';

export function OrderConfirmationPage() {
  const { lastOrder, navigate, openCatalog } = useStore();

  if (!lastOrder) return null;

  return (
    <main className="section" style={{ paddingTop: 36 }}>
      <div className="container" style={{ maxWidth: 680 }}>
        <section className="card" style={{ padding: 36, textAlign: 'center' }}>
          <div
            style={{
              width: 58,
              height: 58,
              margin: '0 auto 14px',
              borderRadius: '9999px',
              background: 'var(--success-100)',
              color: 'var(--success-600)',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <Icon name="check" size={28} />
          </div>

          <h1 style={{ margin: '0 0 8px', fontSize: 28, color: 'var(--navy-900)' }}>
            Thank you! Your order is confirmed.
          </h1>
          <p style={{ margin: '0 0 16px', color: 'var(--text-muted)', fontSize: 14.5 }}>
            We&apos;ve sent a confirmation email to {lastOrder.customerEmail} with tracking details.
          </p>

          <span className="badge badge-info" style={{ fontSize: 13, padding: '6px 14px' }}>
            Order ID: {lastOrder.id}
          </span>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 20,
              textAlign: 'left',
              marginTop: 28,
              paddingTop: 22,
              borderTop: '1px solid var(--border-light)',
            }}
          >
            <div>
              <h3 style={{ margin: '0 0 6px', fontSize: 13.5, color: 'var(--navy-900)' }}>
                Delivery Address
              </h3>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {lastOrder.address.fullName}
                <br />
                {lastOrder.address.street}
                <br />
                {lastOrder.address.city}, {lastOrder.address.postalCode}
              </p>
            </div>
            <div>
              <h3 style={{ margin: '0 0 6px', fontSize: 13.5, color: 'var(--navy-900)' }}>
                Payment &amp; Delivery
              </h3>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {lastOrder.paymentMethod}
                <br />
                Estimated arrival: Dec 21, 2026
              </p>
            </div>
          </div>

          <div
            style={{
              textAlign: 'left',
              marginTop: 24,
              paddingTop: 18,
              borderTop: '1px solid var(--border-light)',
            }}
          >
            <h3 style={{ margin: '0 0 12px', fontSize: 14, color: 'var(--navy-900)' }}>
              Order Summary
            </h3>
            <div style={{ display: 'grid', gap: 10 }}>
              {lastOrder.items.map((item) => (
                <div
                  key={item.productId}
                  style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, color: 'var(--text-secondary)' }}
                >
                  <span>
                    {item.name} &times; {item.quantity}
                  </span>
                  <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                </div>
              ))}
            </div>

            <div className="summary-total">
              <span>Total Paid</span>
              <span>${lastOrder.total.toFixed(2)}</span>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 12, marginTop: 26 }}>
            <Button size="lg" onClick={() => openCatalog({ categoryId: 'ALL' })}>
              Continue Shopping
            </Button>
            <Button variant="secondary" size="lg" onClick={() => navigate('my-orders')}>
              View Order History
            </Button>
          </div>
        </section>
      </div>
    </main>
  );
}
