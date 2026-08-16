import api from './api';
import { mockAdapter } from './mockAdapter';

export const authService = {
  login: async (credentials) => {
    try {
      const payload = {
        emailOrMobile: credentials.emailOrMobile || credentials.email || credentials.mobile,
        password: credentials.password
      };
      const response = await api.post('/auth/login', payload);
      const resData = response.data?.data || response.data;
      const user = resData.user;
      const token = resData.accessToken || resData.token;
      if (user) {
        user.token = token;
        user.id = user._id || user.id;
      }
      return { success: true, user, token };
    } catch (err) {
      console.warn('[Auth API] Fallback to local adapter due to:', err?.message || err);
      const user = await mockAdapter.login(credentials.email || credentials.emailOrMobile, credentials.password, credentials.role);
      return { success: true, user, token: user.token };
    }
  },

  getCurrentUser: async () => {
    try {
      const response = await api.get('/auth/me');
      const userData = response.data?.data || response.data;
      if (userData) {
        userData.id = userData._id || userData.id;
      }
      return userData;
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
