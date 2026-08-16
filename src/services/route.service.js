import api from './api';
import { mockAdapter } from './mockAdapter';

export const routeService = {
  getAll: async () => {
    try {
      const res = await api.get('/routes');
      return res.data;
    } catch {
      return await mockAdapter.getRoutes();
    }
  },

  getById: async (id) => {
    try {
      const res = await api.get(`/routes/${id}`);
      return res.data;
    } catch {
      return await mockAdapter.getRouteById(id);
    }
  },

  create: async (data) => {
    try {
      const res = await api.post('/routes', data);
      return res.data;
    } catch {
      return await mockAdapter.addRoute(data);
    }
  }
};
