import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Icon } from '../../components/Icons';
import { ProductTable } from '../../components/ProductTable';
import { Button, InputField } from '../../components/UI';

export function AdminProductsPage() {
  const { products, categories, saveProduct, deleteProduct } = useStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    id: null,
    name: '',
    sku: '',
    categoryId: categories[0]?.id || 'cat-audio',
    price: '',
    stock: '',
    description: '',
    image: '/images/headphones.jpg',
  });
  const [error, setError] = useState('');

  const openAdd = () => {
    setForm({
      id: null,
      name: '',
      sku: '',
      categoryId: categories[0]?.id || 'cat-audio',
      price: '',
      stock: '10',
      description: '',
      image: '/images/headphones.jpg',
    });
    setError('');
    setModalOpen(true);
  };

  const openEdit = (product) => {
    setForm({
      id: product.id,
      name: product.name,
      sku: product.sku,
      categoryId: product.categoryId,
      price: String(product.price),
      stock: String(product.stock),
      description: product.description || '',
      image: product.image,
    });
    setError('');
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.price || Number(form.price) <= 0) {
      setError('Product name and a positive price are required.');
      return;
    }
    saveProduct(form);
    setModalOpen(false);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
        <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: 14 }}>
          Manage catalog listings, pricing, and availability ({products.length} products).
        </p>
        <Button onClick={openAdd}>
          <Icon name="plus" size={16} />
          Add Product
        </Button>
      </div>

      <ProductTable products={products} onEdit={openEdit} onDelete={deleteProduct} />

      {modalOpen && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-panel">
            <h2 style={{ margin: '0 0 16px', fontSize: 19, color: 'var(--navy-900)' }}>
              {form.id ? 'Edit Product' : 'Add New Product'}
            </h2>

            {error && (
              <div className="alert alert-danger">
                <Icon name="alert" size={16} />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSave}>
              <InputField
                id="adm-prod-name"
                label="Product Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Studio Wireless ANC Headphones"
              />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <InputField
                  id="adm-prod-sku"
                  label="SKU"
                  value={form.sku}
                  onChange={(e) => setForm({ ...form, sku: e.target.value })}
                  placeholder="SS-AUD-101"
                />
                <div className="form-field">
                  <label htmlFor="adm-prod-cat" className="form-label">Category</label>
                  <select
                    id="adm-prod-cat"
                    className="form-select"
                    value={form.categoryId}
                    onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <InputField
                  id="adm-prod-price"
                  label="Price ($)"
                  type="number"
                  step="0.01"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                />
                <InputField
                  id="adm-prod-stock"
                  label="Stock Quantity"
                  type="number"
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label htmlFor="adm-prod-desc" className="form-label">Description</label>
                <textarea
                  id="adm-prod-desc"
                  rows={3}
                  className="form-textarea"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 18 }}>
                <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
                <Button type="submit">{form.id ? 'Save Changes' : 'Create Product'}</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
