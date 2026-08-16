import api from './api';
import { mockAdapter } from './mockAdapter';

export const customerService = {
  getAll: async (params = {}) => {
    try {
      const res = await api.get('/customers', { params });
      const data = res.data.data || res.data;
      const total = res.data.pagination?.total || (Array.isArray(data) ? data.length : 0);
      return { data, total };
    } catch (err) {
      console.warn('[Customer API] Fallback to mock adapter:', err?.message || err);
      return await mockAdapter.getCustomers(params);
    }
  },

  getById: async (id) => {
    try {
      const res = await api.get(`/customers/${id}`);
      return res.data.data || res.data;
    } catch (err) {
      console.warn('[Customer API] Fallback to mock adapter:', err?.message || err);
      return await mockAdapter.getCustomerById(id);
    }
  },

  create: async (data) => {
    try {
      const res = await api.post('/customers', data);
      return res.data.data || res.data;
    } catch (err) {
      console.warn('[Customer API] Fallback to mock adapter:', err?.message || err);
      return await mockAdapter.addCustomer(data);
    }
  }
};
