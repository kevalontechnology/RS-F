import api from './api';
import { mockAdapter } from './mockAdapter';

export const customerService = {
  getAll: async (params = {}) => {
    try {
      const res = await api.get('/customers', { params });
      return res.data;
    } catch {
      return await mockAdapter.getCustomers(params);
    }
  },

  getById: async (id) => {
    try {
      const res = await api.get(`/customers/${id}`);
      return res.data;
    } catch {
      return await mockAdapter.getCustomerById(id);
    }
  },

  create: async (data) => {
    try {
      const res = await api.post('/customers', data);
      return res.data;
    } catch {
      return await mockAdapter.addCustomer(data);
    }
  }
};
