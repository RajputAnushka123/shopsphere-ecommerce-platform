import React, { useMemo, useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { FilterSidebar } from '../../components/FilterSidebar';
import { ProductCard } from '../../components/ProductCard';
import { EmptyState, SkeletonCard, Button } from '../../components/UI';
import { SearchBar } from '../../components/SearchBar';

export function ProductListingPage() {
  const {
    categories,
    products,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    navigate,
  } = useStore();

  const [priceRange, setPriceRange] = useState('ALL');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState('popularity');
  const [page, setPage] = useState(1);
  const [loading] = useState(false);

  const pageSize = 6;

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (selectedCategory === 'SPECIAL_OFFERS') {
      list = list.filter((p) => p.specialOffer || (p.compareAtPrice && p.compareAtPrice > p.price));
    } else if (selectedCategory !== 'ALL') {
      list = list.filter((p) => p.categoryId === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q)
      );
    }

    if (priceRange === 'UNDER_150') list = list.filter((p) => p.price < 150);
    if (priceRange === '150_300') list = list.filter((p) => p.price >= 150 && p.price <= 300);
    if (priceRange === 'OVER_300') list = list.filter((p) => p.price > 300);

    if (inStockOnly) list = list.filter((p) => p.stock > 0);

    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    else list.sort((a, b) => b.popularity - a.popularity);

    return list;
  }, [products, selectedCategory, searchQuery, priceRange, inStockOnly, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginated = filteredProducts.slice((safePage - 1) * pageSize, safePage * pageSize);

  const resetFilters = () => {
    setSelectedCategory('ALL');
    setSearchQuery('');
    setPriceRange('ALL');
    setInStockOnly(false);
    setPage(1);
  };

  return (
    <main className="section" style={{ paddingTop: 28 }}>
      <div className="container">
        <div className="breadcrumbs">
          <button type="button" onClick={() => navigate('home')}>Home</button>
          <span>/</span>
          <span style={{ color: 'var(--navy-900)', fontWeight: 600 }}>All Products</span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16, marginBottom: 22 }}>
          <h1 style={{ margin: 0, fontSize: 28, color: 'var(--navy-900)' }}>Product Catalog</h1>
          <div style={{ width: '100%', maxWidth: 360 }}>
            <SearchBar
              light
              value={searchQuery}
              onChange={(val) => {
                setSearchQuery(val);
                setPage(1);
              }}
              onSubmit={() => setPage(1)}
            />
          </div>
        </div>

        <div className="catalog-layout">
          <FilterSidebar
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={(id) => {
              setSelectedCategory(id);
              setPage(1);
            }}
            priceRange={priceRange}
            onSelectPriceRange={(val) => {
              setPriceRange(val);
              setPage(1);
            }}
            inStockOnly={inStockOnly}
            onToggleInStock={(val) => {
              setInStockOnly(val);
              setPage(1);
            }}
            onReset={resetFilters}
          />

          <div>
            <div className="catalog-toolbar">
              <span style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>
                Showing <strong>{paginated.length}</strong> of <strong>{filteredProducts.length}</strong> products
              </span>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
                  <span style={{ color: 'var(--text-muted)' }}>Sort by</span>
                  <select
                    className="form-select"
                    style={{ width: 'auto', padding: '6px 10px' }}
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="popularity">Popularity</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </label>
              </div>
            </div>

            {loading ? (
              <div className="products-grid-3">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <SkeletonCard key={idx} />
                ))}
              </div>
            ) : paginated.length === 0 ? (
              <EmptyState
                icon="search"
                title="No matching products found"
                message="Try adjusting your search keywords, price range, or availability filters."
                actionLabel="Reset All Filters"
                onAction={resetFilters}
              />
            ) : (
              <>
                <div className="products-grid-3">
                  {paginated.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                <div className="pagination">
                  <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                    Page {safePage} of {totalPages}
                  </span>
                  <div className="pagination-pages">
                    <Button
                      variant="secondary"
                      size="sm"
                      disabled={safePage <= 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                    >
                      Previous
                    </Button>
                    {Array.from({ length: totalPages }).map((_, i) => (
                      <button
                        key={i + 1}
                        type="button"
                        className={`page-btn ${safePage === i + 1 ? 'is-active' : ''}`}
                        onClick={() => setPage(i + 1)}
                      >
                        {i + 1}
                      </button>
                    ))}
                    <Button
                      variant="secondary"
                      size="sm"
                      disabled={safePage >= totalPages}
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    >
                      Next
                    </Button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
