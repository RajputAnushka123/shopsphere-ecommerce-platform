import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Icon } from '../../components/Icons';
import { Button, InputField, EmptyState } from '../../components/UI';

export function CheckoutPage() {
  const { cartDetailed, cartSubtotal, placeOrder, navigate, openCatalog, user } = useStore();

  const [address, setAddress] = useState({
    fullName: user?.name || '',
    street: '42 MG Road, Indiranagar',
    city: 'Bengaluru',
    postalCode: '560038',
    phone: '9876543210',
  });
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [errors, setErrors] = useState({});
  const [bannerError, setBannerError] = useState('');

  const shipping = cartSubtotal >= 100 || cartSubtotal === 0 ? 0 : 12;
  const tax = Number((cartSubtotal * 0.08).toFixed(2));
  const total = Number((cartSubtotal + tax + shipping).toFixed(2));

  const validate = () => {
    const next = {};
    if (!address.fullName.trim()) next.fullName = 'Full name is required.';
    if (!address.street.trim()) next.street = 'Street address is required.';
    if (!address.city.trim()) next.city = 'City is required.';
    if (!address.postalCode.trim()) next.postalCode = 'Postal code is required.';
    if (!address.phone.trim()) next.phone = 'Phone number is required.';
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setBannerError('Please complete all required delivery address fields before placing your order.');
      return;
    }
    setBannerError('');
    await placeOrder({ address, paymentMethod });
  };

  return (
    <div>
      <div className="minimal-header">
        <div className="container minimal-header-inner">
          <Button variant="ghost" size="sm" onClick={() => navigate('cart')}>
            <Icon name="arrow-left" size={16} />
            Back to Cart
          </Button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, color: 'var(--navy-900)' }}>
            <Icon name="lock" size={16} />
            <span>ShopSphere Checkout</span>
          </div>
          <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Secure Demo Checkout</span>
        </div>
      </div>

      <main className="section" style={{ paddingTop: 28 }}>
        <div className="container">
          {cartDetailed.length === 0 ? (
            <EmptyState
              icon="cart"
              title="No items in your checkout"
              message="Add items to your shopping cart before proceeding to checkout."
              actionLabel="Browse Products"
              onAction={() => openCatalog({ categoryId: 'ALL' })}
            />
          ) : (
            <form onSubmit={handleSubmit} className="two-col-checkout" noValidate>
              <div style={{ display: 'grid', gap: 20 }}>
                {bannerError && (
                  <div className="alert alert-danger" role="alert" style={{ marginBottom: 0 }}>
                    <Icon name="alert" size={18} />
                    <span>{bannerError}</span>
                  </div>
                )}

                <section className="card" style={{ padding: 24 }}>
                  <h2 style={{ margin: '0 0 18px', fontSize: 18, color: 'var(--navy-900)' }}>
                    1. Delivery Address
                  </h2>

                  <InputField
                    id="chk-name"
                    label="Full Name"
                    value={address.fullName}
                    onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                    error={errors.fullName}
                  />

                  <InputField
                    id="chk-street"
                    label="Street Address"
                    value={address.street}
                    onChange={(e) => setAddress({ ...address, street: e.target.value })}
                    error={errors.street}
                  />

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                    <InputField
                      id="chk-city"
                      label="City"
                      value={address.city}
                      onChange={(e) => setAddress({ ...address, city: e.target.value })}
                      error={errors.city}
                    />
                    <InputField
                      id="chk-zip"
                      label="Postal Code"
                      value={address.postalCode}
                      onChange={(e) => setAddress({ ...address, postalCode: e.target.value })}
                      error={errors.postalCode}
                    />
                  </div>

                  <InputField
                    id="chk-phone"
                    label="Phone Number"
                    value={address.phone}
                    onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                    error={errors.phone}
                    className=""
                  />
                </section>

                <section className="card" style={{ padding: 24 }}>
                  <h2 style={{ margin: '0 0 16px', fontSize: 18, color: 'var(--navy-900)' }}>
                    2. Payment Method (Simulated)
                  </h2>

                  <label
                    className={`payment-option ${paymentMethod === 'card' ? 'is-selected' : ''}`}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <input
                        type="radio"
                        name="pay-method"
                        checked={paymentMethod === 'card'}
                        onChange={() => setPaymentMethod('card')}
                      />
                      <div>
                        <div style={{ fontWeight: 600, color: 'var(--navy-900)' }}>
                          Credit / Debit Card (Demo)
                        </div>
                        <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
                          Visa ending in 4242 &middot; No real charge
                        </div>
                      </div>
                    </div>
                    <Icon name="card" size={20} />
                  </label>

                  <label
                    className={`payment-option ${paymentMethod === 'cod' ? 'is-selected' : ''}`}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <input
                        type="radio"
                        name="pay-method"
                        checked={paymentMethod === 'cod'}
                        onChange={() => setPaymentMethod('cod')}
                      />
                      <div>
                        <div style={{ fontWeight: 600, color: 'var(--navy-900)' }}>
                          Cash on Delivery
                        </div>
                        <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
                          Pay upon courier arrival
                        </div>
                      </div>
                    </div>
                    <Icon name="truck" size={20} />
                  </label>
                </section>
              </div>

              <aside className="summary-card">
                <h2 style={{ margin: '0 0 16px', fontSize: 18, color: 'var(--navy-900)' }}>
                  Order Summary ({cartDetailed.reduce((s, i) => s + i.quantity, 0)} items)
                </h2>

                <div style={{ display: 'grid', gap: 12, marginBottom: 18 }}>
                  {cartDetailed.map(({ product, quantity, lineTotal }) => (
                    <div key={product.id} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <img
                        src={product.image}
                        alt={product.name}
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: 8,
                          objectFit: 'cover',
                          background: 'var(--bg-studio)',
                        }}
                      />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div
                          style={{
                            fontSize: 13.5,
                            fontWeight: 600,
                            color: 'var(--navy-900)',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {product.name}
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Qty: {quantity}</div>
                      </div>
                      <strong style={{ fontSize: 13.5 }}>${lineTotal.toFixed(2)}</strong>
                    </div>
                  ))}
                </div>

                <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: 14 }}>
                  <div className="summary-row">
                    <span>Subtotal</span>
                    <strong>${cartSubtotal.toFixed(2)}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Shipping</span>
                    <strong style={{ color: 'var(--success-600)' }}>
                      {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                    </strong>
                  </div>
                  <div className="summary-row">
                    <span>Tax (8%)</span>
                    <strong>${tax.toFixed(2)}</strong>
                  </div>
                </div>

                <div className="summary-total">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>

                <Button type="submit" block size="lg" style={{ marginTop: 18 }}>
                  <Icon name="check" size={16} />
                  Place Order &mdash; ${total.toFixed(2)}
                </Button>
              </aside>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}
