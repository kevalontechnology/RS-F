import api from './api';
import { mockAdapter } from './mockAdapter';

export const paymentService = {
  getAll: async () => {
    try {
      const res = await api.get('/payments');
      const data = res.data.data || res.data;
      return { data: Array.isArray(data) ? data : (data.payments || []) };
    } catch (err) {
      console.warn('[Payment API] Fallback to mock adapter:', err?.message || err);
      return await mockAdapter.getPayments();
    }
  },

  recordPayment: async (payload) => {
    try {
      const res = await api.post('/payments', payload);
      return res.data.data || res.data;
    } catch (err) {
      console.warn('[Payment API] Fallback to mock adapter:', err?.message || err);
      return await mockAdapter.recordPayment(payload);
    }
  }
};
