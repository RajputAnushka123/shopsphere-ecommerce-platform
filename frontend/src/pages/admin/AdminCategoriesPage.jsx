import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Icon } from '../../components/Icons';
import { Button, InputField } from '../../components/UI';

export function AdminCategoriesPage() {
  const { categories, products, saveCategory, deleteCategory } = useStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ id: null, name: '', description: '' });

  const openAdd = () => {
    setForm({ id: null, name: '', description: '' });
    setModalOpen(true);
  };

  const openEdit = (cat) => {
    setForm({ id: cat.id, name: cat.name, description: cat.description });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    saveCategory(form);
    setModalOpen(false);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
        <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: 14 }}>
          Organize storefront taxonomy and product groupings.
        </p>
        <Button onClick={openAdd}>
          <Icon name="plus" size={16} />
          Add Category
        </Button>
      </div>

      <div className="products-grid-3">
        {categories.map((cat) => {
          const count = products.filter((p) => p.categoryId === cat.id).length;
          return (
            <div key={cat.id} className="card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div className="category-icon">
                  <Icon name={cat.icon || 'tag'} size={20} />
                </div>
                <span className="badge badge-success">{count} {count === 1 ? 'product' : 'products'}</span>
              </div>
              <div>
                <h3 style={{ margin: '0 0 4px', fontSize: 16, color: 'var(--navy-900)' }}>{cat.name}</h3>
                <p style={{ margin: 0, fontSize: 13, color: 'var(--text-muted)' }}>{cat.description}</p>
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 6 }}>
                <Button variant="secondary" size="sm" onClick={() => openEdit(cat)}>
                  Edit
                </Button>
                <Button variant="danger-outline" size="sm" onClick={() => deleteCategory(cat.id)}>
                  Delete
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {modalOpen && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-panel" style={{ maxWidth: 440 }}>
            <h2 style={{ margin: '0 0 16px', fontSize: 19, color: 'var(--navy-900)' }}>
              {form.id ? 'Edit Category' : 'Add Category'}
            </h2>
            <form onSubmit={handleSave}>
              <InputField
                id="adm-cat-name"
                label="Category Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Workspace & Desk"
              />
              <div className="form-field">
                <label htmlFor="adm-cat-desc" className="form-label">Description</label>
                <textarea
                  id="adm-cat-desc"
                  rows={3}
                  className="form-textarea"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
                <Button type="submit">{form.id ? 'Save Category' : 'Create Category'}</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
