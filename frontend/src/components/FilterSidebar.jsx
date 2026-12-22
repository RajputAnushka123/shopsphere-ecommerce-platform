import React from 'react';

export function FilterSidebar({
  categories,
  selectedCategory,
  onSelectCategory,
  priceRange,
  onSelectPriceRange,
  inStockOnly,
  onToggleInStock,
  onReset,
}) {
  const priceOptions = [
    { id: 'ALL', label: 'Any Price' },
    { id: 'UNDER_150', label: 'Under $150' },
    { id: '150_300', label: '$150 – $300' },
    { id: 'OVER_300', label: '$300 & Above' },
  ];

  return (
    <aside className="filter-sidebar" aria-label="Catalog Filters">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <h3 style={{ margin: 0, fontSize: 16, color: 'var(--navy-900)' }}>Filters</h3>
        <button
          type="button"
          onClick={onReset}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--accent-600)',
            fontSize: 12.5,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Reset
        </button>
      </div>

      <div className="filter-group">
        <h4>Category</h4>
        <label className="filter-option">
          <input
            type="radio"
            name="filter-cat"
            checked={selectedCategory === 'ALL'}
            onChange={() => onSelectCategory('ALL')}
          />
          <span>All Categories</span>
        </label>
        {categories.map((cat) => (
          <label key={cat.id} className="filter-option">
            <input
              type="radio"
              name="filter-cat"
              checked={selectedCategory === cat.id}
              onChange={() => onSelectCategory(cat.id)}
            />
            <span>{cat.name}</span>
          </label>
        ))}
      </div>

      <div className="filter-group">
        <h4>Price Range</h4>
        {priceOptions.map((opt) => (
          <label key={opt.id} className="filter-option">
            <input
              type="radio"
              name="filter-price"
              checked={priceRange === opt.id}
              onChange={() => onSelectPriceRange(opt.id)}
            />
            <span>{opt.label}</span>
          </label>
        ))}
      </div>

      <div className="filter-group">
        <h4>Availability</h4>
        <label className="filter-option">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => onToggleInStock(e.target.checked)}
          />
          <span>In Stock Only</span>
        </label>
      </div>
    </aside>
  );
}
