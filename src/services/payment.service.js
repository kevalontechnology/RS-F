import api from './api';
import { mockAdapter } from './mockAdapter';

export const paymentService = {
  getAll: async () => {
    try {
      const res = await api.get('/payments');
      return res.data;
    } catch {
      return await mockAdapter.getPayments();
    }
  },

  recordPayment: async (payload) => {
    try {
      const res = await api.post('/payments', payload);
      return res.data;
    } catch {
      return await mockAdapter.recordPayment(payload);
    }
  }
};
