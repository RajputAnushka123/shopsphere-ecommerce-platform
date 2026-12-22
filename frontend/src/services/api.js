/**
 * ShopSphere API Client Abstraction
 * Maps directly to Java Spring Boot REST Controllers (/api/*).
 * When the backend is not connected, callers fall back cleanly to local state.
 */

const API_BASE = '/api';

async function request(path, options = {}) {
  const token = localStorage.getItem('shopsphere_jwt');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.message || `API request failed (${response.status})`);
  }

  return response.status === 204 ? null : response.json();
}

export const shopApi = {
  auth: {
    login: (payload) => request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
    register: (payload) => request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  },
  products: {
    list: (params = '') => request(`/products${params}`),
    getById: (id) => request(`/products/${id}`),
    create: (payload) => request('/admin/products', { method: 'POST', body: JSON.stringify(payload) }),
    update: (id, payload) => request(`/admin/products/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
    remove: (id) => request(`/admin/products/${id}`, { method: 'DELETE' }),
    updateStock: (id, stock) =>
      request(`/admin/inventory/${id}`, { method: 'PATCH', body: JSON.stringify({ stock }) }),
  },
  categories: {
    list: () => request('/categories'),
    create: (payload) => request('/admin/categories', { method: 'POST', body: JSON.stringify(payload) }),
    update: (id, payload) => request(`/admin/categories/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
    remove: (id) => request(`/admin/categories/${id}`, { method: 'DELETE' }),
  },
  orders: {
    listMine: () => request('/orders/my'),
    listAll: () => request('/admin/orders'),
    placeOrder: (payload) => request('/orders', { method: 'POST', body: JSON.stringify(payload) }),
    cancel: (id) => request(`/orders/${encodeURIComponent(id)}/cancel`, { method: 'PATCH' }),
    updateStatus: (id, status) =>
      request(`/admin/orders/${encodeURIComponent(id)}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      }),
  },
  customers: {
    listAll: () => request('/admin/customers'),
    toggleStatus: (id, status) =>
      request(`/admin/customers/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  },
};
