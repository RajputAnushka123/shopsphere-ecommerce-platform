import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Icon } from '../../components/Icons';
import { Button, EmptyState } from '../../components/UI';

export function CartPage() {
  const {
    cartDetailed,
    cartSubtotal,
    updateCartQty,
    removeFromCart,
    navigate,
    openCatalog,
  } = useStore();

  const [previewEmpty] = useState(false);

  const items = previewEmpty ? [] : cartDetailed;
  const shipping = items.length === 0 || cartSubtotal >= 100 ? 0 : 12;
  const tax = Number((cartSubtotal * 0.08).toFixed(2));
  const total = Number((cartSubtotal + tax + shipping).toFixed(2));

  return (
    <main className="section" style={{ paddingTop: 28 }}>
      <div className="container">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 22 }}>
          <h1 style={{ margin: 0, fontSize: 28, color: 'var(--navy-900)' }}>Shopping Cart</h1>
        </div>

        {items.length === 0 ? (
          <EmptyState
            icon="cart"
            title="Your shopping cart is empty"
            message="Looks like you haven't added any curated tech or workspace essentials yet."
            actionLabel="Browse Products"
            onAction={() => openCatalog({ categoryId: 'ALL' })}
          />
        ) : (
          <div className="two-col-checkout">
            <div style={{ display: 'grid', gap: 14 }}>
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="cart-item-card">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="cart-item-img"
                    style={{ cursor: 'pointer' }}
                    onClick={() => navigate('product-details', { productId: product.id })}
                  />

                  <div style={{ flex: 1, minWidth: 180 }}>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{product.sku}</div>
                    <h3
                      style={{ margin: '2px 0 4px', fontSize: 16, color: 'var(--navy-900)', cursor: 'pointer' }}
                      onClick={() => navigate('product-details', { productId: product.id })}
                    >
                      {product.name}
                    </h3>
                    <div style={{ fontWeight: 700, color: 'var(--navy-900)' }}>
                      ${product.price.toFixed(2)}
                    </div>
                  </div>

                  <div className="qty-stepper">
                    <button
                      type="button"
                      onClick={() => updateCartQty(product.id, quantity - 1)}
                      aria-label={`Decrease quantity for ${product.name}`}
                    >
                      &minus;
                    </button>
                    <span>{quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateCartQty(product.id, quantity + 1)}
                      aria-label={`Increase quantity for ${product.name}`}
                    >
                      +
                    </button>
                  </div>

                  <Button
                    variant="danger-outline"
                    size="sm"
                    onClick={() => removeFromCart(product.id)}
                    aria-label={`Remove ${product.name}`}
                  >
                    <Icon name="trash" size={15} />
                  </Button>
                </div>
              ))}
            </div>

            <aside className="summary-card">
              <h2 style={{ margin: '0 0 16px', fontSize: 18, color: 'var(--navy-900)' }}>
                Order Summary
              </h2>
              <div className="summary-row">
                <span>Subtotal</span>
                <strong>${cartSubtotal.toFixed(2)}</strong>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <strong style={{ color: shipping === 0 ? 'var(--success-600)' : 'inherit' }}>
                  {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                </strong>
              </div>
              <div className="summary-row">
                <span>Estimated Tax (8%)</span>
                <strong>${tax.toFixed(2)}</strong>
              </div>

              <div className="summary-total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <Button
                block
                size="lg"
                style={{ marginTop: 18 }}
                onClick={() => navigate('checkout')}
              >
                Proceed to Checkout
                <Icon name="arrow-right" size={16} />
              </Button>
              <Button
                variant="secondary"
                block
                style={{ marginTop: 10 }}
                onClick={() => openCatalog({ categoryId: 'ALL' })}
              >
                Continue Shopping
              </Button>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
