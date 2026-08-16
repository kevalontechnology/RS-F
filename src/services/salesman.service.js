import api from './api';
import { mockAdapter } from './mockAdapter';

export const salesmanService = {
  getAll: async (params = {}) => {
    try {
      const res = await api.get('/salesmen', { params });
      const data = res.data.data || res.data;
      const total = res.data.pagination?.total || (Array.isArray(data) ? data.length : 0);
      return { data, total };
    } catch (err) {
      console.warn('[Salesman API] Fallback to mock adapter:', err?.message || err);
      return await mockAdapter.getSalesmen(params);
    }
  },

  create: async (data) => {
    try {
      const res = await api.post('/salesmen', data);
      return res.data.data || res.data;
    } catch (err) {
      console.warn('[Salesman API] Fallback to mock adapter:', err?.message || err);
      return await mockAdapter.addSalesman(data);
    }
  },

  update: async (id, data) => {
    try {
      const res = await api.put(`/salesmen/${id}`, data);
      return res.data.data || res.data;
    } catch (err) {
      console.warn('[Salesman API] Fallback to mock adapter:', err?.message || err);
      return await mockAdapter.updateSalesman(id, data);
    }
  },

  toggleStatus: async (id, currentStatus) => {
    const newStatus = currentStatus === 'Active' ? 'Inactive' : 'Active';
    try {
      const res = await api.patch(`/salesmen/${id}/status`, { status: newStatus });
      return res.data.data || res.data;
    } catch (err) {
      console.warn('[Salesman API] Fallback to mock adapter:', err?.message || err);
      return await mockAdapter.updateSalesman(id, { status: newStatus });
    }
  }
};
