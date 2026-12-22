import React from 'react';
import { useStore } from '../../context/StoreContext';
import { Icon } from '../../components/Icons';
import { ProductCard } from '../../components/ProductCard';
import { Button } from '../../components/UI';

export function HomePage() {
  const { categories, products, openCatalog } = useStore();

  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);
  const bestSellers = products.filter((p) => p.bestSeller).slice(0, 4);

  return (
    <main>
      <div className="container">
        {/* Hero Banner */}
        <section className="hero-banner" aria-label="Featured Promotion">
          <div className="hero-content">
            <span className="hero-pill">Winter Tech Event &mdash; Up to 25% Off</span>
            <h1 className="hero-title">Precision Gear for Work and Everyday Carry</h1>
            <p className="hero-desc">
              Discover curated audio, smart wearables, and ergonomic desk essentials backed by fast
              2-day shipping and 30-day returns.
            </p>
            <div className="hero-actions">
              <Button
                variant="secondary"
                size="lg"
                onClick={() => openCatalog({ categoryId: 'ALL', query: '' })}
              >
                Shop Now
                <Icon name="arrow-right" size={16} />
              </Button>
              <Button
                variant="ghost"
                size="lg"
                style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.3)', borderWidth: 1, borderStyle: 'solid' }}
                onClick={() => openCatalog({ categoryId: 'SPECIAL_OFFERS', query: '' })}
              >
                View Special Offers
              </Button>
            </div>
          </div>

          <div className="hero-media">
            <img
              src="/images/hero-banner.jpg"
              alt="Modern desk setup with laptop and wireless headphones"
            />
          </div>
        </section>

        {/* Popular Categories */}
        <section className="section">
          <div className="section-header">
            <div>
              <h2 className="section-title">Popular Categories</h2>
              <p className="section-subtitle">Explore curated hardware across four core collections.</p>
            </div>
            <Button variant="ghost" onClick={() => openCatalog({ categoryId: 'ALL', query: '' })}>
              Browse All
              <Icon name="arrow-right" size={15} />
            </Button>
          </div>

          <div className="categories-grid">
            {categories.map((cat) => {
              const count = products.filter((p) => p.categoryId === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  className="category-tile"
                  onClick={() => openCatalog({ categoryId: cat.id, query: '' })}
                >
                  <div className="category-icon">
                    <Icon name={cat.icon || 'tag'} size={20} />
                  </div>
                  <div>
                    <h3>{cat.name}</h3>
                    <p>{count} {count === 1 ? 'product' : 'products'}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Featured Products */}
        <section className="section" style={{ paddingTop: 12 }}>
          <div className="section-header">
            <div>
              <h2 className="section-title">Featured Products</h2>
              <p className="section-subtitle">Handpicked essentials crafted for studio and travel.</p>
            </div>
            <Button variant="ghost" onClick={() => openCatalog({ categoryId: 'ALL', query: '' })}>
              View All Products
              <Icon name="arrow-right" size={15} />
            </Button>
          </div>

          <div className="products-grid-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Special Offers Strip */}
        <section className="section" style={{ paddingTop: 8, paddingBottom: 8 }}>
          <div className="promo-strip">
            <div>
              <span className="promo-eyebrow">Limited-Time Bundle</span>
              <h2 style={{ margin: '0 0 6px', fontSize: 22, color: 'var(--navy-900)' }}>
                Save $45 on Workspace Essentials
              </h2>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: 14.5 }}>
                Pair any Mechanical Keyboard with our Architectural LED Desk Lamp and get free express
                delivery at checkout.
              </p>
            </div>
            <Button
              size="lg"
              onClick={() => openCatalog({ categoryId: 'SPECIAL_OFFERS', query: '' })}
            >
              Explore Bundle Deals
            </Button>
          </div>
        </section>

        {/* Best-Selling Products */}
        <section className="section">
          <div className="section-header">
            <div>
              <h2 className="section-title">Best-Selling Products</h2>
              <p className="section-subtitle">Top-rated customer favorites this season.</p>
            </div>
            <Button variant="ghost" onClick={() => openCatalog({ categoryId: 'ALL', query: '' })}>
              See Top Sellers
              <Icon name="arrow-right" size={15} />
            </Button>
          </div>

          <div className="products-grid-4">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
