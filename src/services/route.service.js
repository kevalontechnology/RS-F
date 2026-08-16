import api from './api';
import { mockAdapter } from './mockAdapter';

export const routeService = {
  getAll: async () => {
    try {
      const res = await api.get('/routes');
      const data = res.data.data || res.data;
      return { data: Array.isArray(data) ? data : (data.routes || []) };
    } catch (err) {
      console.warn('[Route API] Fallback to mock adapter:', err?.message || err);
      return await mockAdapter.getRoutes();
    }
  },

  getById: async (id) => {
    try {
      const res = await api.get(`/routes/${id}`);
      return res.data.data || res.data;
    } catch (err) {
      console.warn('[Route API] Fallback to mock adapter:', err?.message || err);
      return await mockAdapter.getRouteById(id);
    }
  },

  create: async (data) => {
    try {
      const res = await api.post('/routes', data);
      return res.data.data || res.data;
    } catch (err) {
      console.warn('[Route API] Fallback to mock adapter:', err?.message || err);
      return await mockAdapter.addRoute(data);
    }
  }
};
