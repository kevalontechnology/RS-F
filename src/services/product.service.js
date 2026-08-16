import api from './api';
import { mockAdapter } from './mockAdapter';

export const productService = {
  getAll: async (params = {}) => {
    try {
      const res = await api.get('/products', { params });
      return res.data;
    } catch {
      return await mockAdapter.getProducts(params);
    }
  },

  create: async (data) => {
    try {
      const res = await api.post('/products', data);
      return res.data;
    } catch {
      return await mockAdapter.addProduct(data);
    }
  },

  update: async (id, data) => {
    try {
      const res = await api.put(`/products/${id}`, data);
      return res.data;
    } catch {
      return await mockAdapter.updateProduct(id, data);
    }
  }
};
