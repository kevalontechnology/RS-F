import api from './api';
import { mockAdapter } from './mockAdapter';

export const reportService = {
  getDashboardStats: async () => {
    try {
      const res = await api.get('/reports/dashboard');
      return res.data;
    } catch {
      return await mockAdapter.getDashboardStats();
    }
  },

  getNotifications: async () => {
    try {
      const res = await api.get('/notifications');
      return res.data;
    } catch {
      return await mockAdapter.getNotifications();
    }
  }
};
