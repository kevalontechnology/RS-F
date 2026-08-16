import api from './api';
import { mockAdapter } from './mockAdapter';

export const ledgerService = {
  getByCustomer: async (customerId = null) => {
    try {
      const endpoint = customerId ? `/customers/${customerId}/ledger` : '/ledger';
      const res = await api.get(endpoint, { params: customerId ? {} : { customerId } });
      const data = res.data.data || res.data;
      return { data: Array.isArray(data) ? data : (data.ledgerEntries || []) };
    } catch (err) {
      console.warn('[Ledger API] Fallback to mock adapter:', err?.message || err);
      return await mockAdapter.getLedger(customerId);
    }
  }
};
