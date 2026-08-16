import api from './api';
import { mockAdapter } from './mockAdapter';

export const productService = {
  getAll: async (params = {}) => {
    try {
      const res = await api.get('/products', { params });
      const data = res.data.data || res.data;
      const total = res.data.pagination?.total || (Array.isArray(data) ? data.length : 0);
      return { data, total };
    } catch (err) {
      console.warn('[Product API] Fallback to mock adapter:', err?.message || err);
      return await mockAdapter.getProducts(params);
    }
  },

  create: async (data) => {
    try {
      const res = await api.post('/products', data);
      return res.data.data || res.data;
    } catch (err) {
      console.warn('[Product API] Fallback to mock adapter:', err?.message || err);
      return await mockAdapter.addProduct(data);
    }
  },

  update: async (id, data) => {
    try {
      const res = await api.put(`/products/${id}`, data);
      return res.data.data || res.data;
    } catch (err) {
      console.warn('[Product API] Fallback to mock adapter:', err?.message || err);
      return await mockAdapter.updateProduct(id, data);
    }
  }
};
