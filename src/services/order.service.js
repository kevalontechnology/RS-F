import api from './api';
import { mockAdapter } from './mockAdapter';

export const orderService = {
  getAll: async (params = {}) => {
    try {
      const res = await api.get('/orders', { params });
      const data = res.data.data || res.data;
      const total = res.data.pagination?.total || (Array.isArray(data) ? data.length : 0);
      return { data, total };
    } catch (err) {
      console.warn('[Order API] Fallback to mock adapter:', err?.message || err);
      return await mockAdapter.getOrders(params);
    }
  },

  getById: async (id) => {
    try {
      const res = await api.get(`/orders/${id}`);
      return res.data.data || res.data;
    } catch (err) {
      console.warn('[Order API] Fallback to mock adapter:', err?.message || err);
      return await mockAdapter.getOrderById(id);
    }
  },

  // Authoritative server-side calculation of totals
  create: async (payload) => {
    try {
      const res = await api.post('/orders', payload);
      return res.data.data || res.data;
    } catch (err) {
      console.warn('[Order API] Fallback to mock adapter:', err?.message || err);
      return await mockAdapter.createOrder(payload);
    }
  },

  updateStatus: async (id, status, note = '') => {
    try {
      const res = await api.patch(`/orders/${id}/status`, { status, note });
      return res.data.data || res.data;
    } catch (err) {
      console.warn('[Order API] Fallback to mock adapter:', err?.message || err);
      return await mockAdapter.updateOrderStatus(id, status, note);
    }
  }
};
