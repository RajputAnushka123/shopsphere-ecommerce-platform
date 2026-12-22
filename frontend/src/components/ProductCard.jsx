import React from 'react';
import { useStore } from '../context/StoreContext';
import { Icon } from './Icons';
import { Button, StatusBadge } from './UI';

export function ProductCard({ product }) {
  const { navigate, addToCart } = useStore();
  const isOut = product.stock <= 0;
  const isLow = product.stock > 0 && product.stock <= 6;
  const stockLabel = isOut ? 'Out of Stock' : isLow ? 'Low Stock' : 'In Stock';

  const discountPct =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
      : null;

  return (
    <article className="product-card">
      <div
        className="product-thumb"
        onClick={() => navigate('product-details', { productId: product.id })}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter') navigate('product-details', { productId: product.id });
        }}
      >
        <img src={product.image} alt={product.name} loading="lazy" />
        {discountPct && <span className="product-discount-tag">Save {discountPct}%</span>}
      </div>

      <div className="product-body">
        <span className="product-category-label">{product.categoryName}</span>
        <h3
          className="product-title"
          onClick={() => navigate('product-details', { productId: product.id })}
        >
          {product.name}
        </h3>

        <div className="product-rating">
          <span className="stars-row" aria-label={`Rated ${product.rating} out of 5`}>
            <Icon name="star" size={13} />
          </span>
          <strong>{product.rating.toFixed(1)}</strong>
          <span style={{ color: 'var(--text-light)' }}>({product.reviewCount})</span>
        </div>

        <div className="product-price-row">
          <div>
            <span className="product-price">${product.price.toFixed(2)}</span>
            {product.compareAtPrice && (
              <span className="product-compare-price">
                ${product.compareAtPrice.toFixed(2)}
              </span>
            )}
          </div>
          <StatusBadge status={stockLabel} />
        </div>

        <Button
          variant={isOut ? 'secondary' : 'primary'}
          disabled={isOut}
          block
          onClick={() => addToCart(product.id, 1)}
          style={{ marginTop: 8 }}
        >
          {!isOut && <Icon name="cart" size={15} />}
          {isOut ? 'Out of Stock' : 'Add to Cart'}
        </Button>
      </div>
    </article>
  );
}
