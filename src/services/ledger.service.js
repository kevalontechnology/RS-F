import api from './api';
import { mockAdapter } from './mockAdapter';

export const ledgerService = {
  getByCustomer: async (customerId = null) => {
    try {
      const res = await api.get('/ledger', { params: { customerId } });
      return res.data;
    } catch {
      return await mockAdapter.getLedger(customerId);
    }
  }
};
