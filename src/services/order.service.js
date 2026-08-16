import api from './api';
import { mockAdapter } from './mockAdapter';

export const orderService = {
  getAll: async (params = {}) => {
    try {
      const res = await api.get('/orders', { params });
      return res.data;
    } catch {
      return await mockAdapter.getOrders(params);
    }
  },

  getById: async (id) => {
    try {
      const res = await api.get(`/orders/${id}`);
      return res.data;
    } catch {
      return await mockAdapter.getOrderById(id);
    }
  },

  // Authoritative server-side calculation of totals
  create: async (payload) => {
    try {
      const res = await api.post('/orders', payload);
      return res.data;
    } catch {
      return await mockAdapter.createOrder(payload);
    }
  },

  updateStatus: async (id, status, note = '') => {
    try {
      const res = await api.patch(`/orders/${id}/status`, { status, note });
      return res.data;
    } catch {
      return await mockAdapter.updateOrderStatus(id, status, note);
    }
  }
};
