import api from './api';
import { mockAdapter } from './mockAdapter';

export const reportService = {
  getDashboardStats: async () => {
    try {
      const res = await api.get('/reports/dashboard');
      return res.data.data || res.data;
    } catch (err) {
      console.warn('[Report API] Fallback to mock adapter:', err?.message || err);
      return await mockAdapter.getDashboardStats();
    }
  },

  getNotifications: async () => {
    try {
      const res = await api.get('/notifications');
      const data = res.data.data || res.data;
      return { data: Array.isArray(data) ? data : (data.notifications || []) };
    } catch (err) {
      console.warn('[Report API] Fallback to mock adapter:', err?.message || err);
      return await mockAdapter.getNotifications();
    }
  }
};
