import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Icon } from '../../components/Icons';
import { ProductCard } from '../../components/ProductCard';
import { Button, StatusBadge } from '../../components/UI';

export function ProductDetailsPage({ productId }) {
  const { products, navigate, addToCart, openCatalog } = useStore();
  const product = products.find((p) => p.id === productId) || products[0];

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const isOut = product.stock <= 0;
  const stockBadge = isOut ? 'Out of Stock' : `In Stock - ${product.stock} units left`;
  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <main className="section" style={{ paddingTop: 28 }}>
      <div className="container">
        <div className="breadcrumbs">
          <button type="button" onClick={() => navigate('home')}>Home</button>
          <span>/</span>
          <button
            type="button"
            onClick={() => openCatalog({ categoryId: product.categoryId })}
          >
            {product.categoryName}
          </button>
          <span>/</span>
          <span style={{ color: 'var(--navy-900)', fontWeight: 600 }}>{product.name}</span>
        </div>

        <section className="pdp-grid">
          <div>
            <div className="pdp-main-img">
              <img src={gallery[activeImageIdx] || product.image} alt={product.name} />
            </div>
            <div className="pdp-thumbs">
              {gallery.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`pdp-thumb ${activeImageIdx === idx ? 'is-active' : ''}`}
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={`View thumbnail ${idx + 1}`}
                >
                  <img src={img} alt={`${product.name} view ${idx + 1}`} />
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <StatusBadge status={isOut ? 'Out of Stock' : 'In Stock'} />
              <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
                {isOut ? 'Currently unavailable' : stockBadge} &middot; SKU: {product.sku}
              </span>
            </div>

            <h1 style={{ margin: '0 0 10px', fontSize: 28, color: 'var(--navy-900)', lineHeight: 1.2 }}>
              {product.name}
            </h1>

            <div className="product-rating" style={{ marginBottom: 14 }}>
              <span className="stars-row">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Icon key={i} name="star" size={14} />
                ))}
              </span>
              <strong>{product.rating.toFixed(1)}</strong>
              <span style={{ color: 'var(--text-muted)' }}>({product.reviewCount} verified reviews)</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <span style={{ fontSize: 28, fontWeight: 800, color: 'var(--navy-900)' }}>
                ${product.price.toFixed(2)}
              </span>
              {product.compareAtPrice && (
                <>
                  <span style={{ fontSize: 16, color: 'var(--text-light)', textDecoration: 'line-through' }}>
                    ${product.compareAtPrice.toFixed(2)}
                  </span>
                  <span className="badge badge-danger">
                    Save ${(product.compareAtPrice - product.price).toFixed(0)}
                  </span>
                </>
              )}
            </div>

            <p style={{ margin: '0 0 22px', color: 'var(--text-secondary)', fontSize: 14.5, lineHeight: 1.65 }}>
              {product.description}
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
              <div className="qty-stepper" aria-label="Quantity selector">
                <button
                  type="button"
                  disabled={isOut || quantity <= 1}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  &minus;
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  disabled={isOut || quantity >= product.stock}
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <Button
                size="lg"
                disabled={isOut}
                onClick={() => addToCart(product.id, quantity)}
                style={{ flex: 1 }}
              >
                <Icon name="cart" size={17} />
                {isOut ? 'Out of Stock' : 'Add to Cart'}
              </Button>
            </div>

            <h3 style={{ margin: '0 0 8px', fontSize: 15, color: 'var(--navy-900)' }}>
              Technical Specifications
            </h3>
            <table className="specs-table">
              <tbody>
                {product.specs.map((row) => (
                  <tr key={row.label}>
                    <th>{row.label}</th>
                    <td>{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="section">
          <div className="section-header">
            <h2 className="section-title">Related Products</h2>
          </div>
          <div className="products-grid-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
