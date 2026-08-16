import api from './api';
import { mockAdapter } from './mockAdapter';

export const authService = {
  login: async (credentials) => {
    try {
      const response = await api.post('/auth/login', credentials);
      return response.data;
    } catch {
      // Fallback to mock adapter
      const user = await mockAdapter.login(credentials.email, credentials.password, credentials.role);
      return { success: true, user, token: user.token };
    }
  },

  getCurrentUser: async () => {
    try {
      const response = await api.get('/auth/me');
      return response.data;
    } catch {
      const stored = localStorage.getItem('ravi_sales_user');
      return stored ? JSON.parse(stored) : null;
    }
  },

  logout: async () => {
    try {
      await api.post('/auth/logout');
    } catch {
      // ignore mock logout error
    } finally {
      localStorage.removeItem('ravi_sales_token');
      localStorage.removeItem('ravi_sales_user');
    }
  }
};
