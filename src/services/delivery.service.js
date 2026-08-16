import api from './api';
import { mockAdapter } from './mockAdapter';

export const deliveryService = {
  getTodayDeliveries: async () => {
    try {
      const res = await api.get('/deliveries/today');
      const data = res.data.data || res.data;
      return { data: Array.isArray(data) ? data : (data.deliveries || []) };
    } catch (err) {
      console.warn('[Delivery API] Fallback to mock adapter:', err?.message || err);
      // Filter out orders that are in delivery pipeline
      const { data } = await mockAdapter.getOrders();
      const activeDeliveries = data.filter(o => 
        o.orderStatus === 'READY FOR DELIVERY' || 
        o.orderStatus === 'OUT FOR DELIVERY' || 
        o.orderStatus === 'DELIVERED'
      );
      return { data: activeDeliveries };
    }
  },

  startDelivery: async (orderId) => {
    return await orderService.updateStatus(orderId, 'OUT FOR DELIVERY', 'Delivery started by Admin');
  },

  markDelivered: async (orderId, note) => {
    return await orderService.updateStatus(orderId, 'DELIVERED', note || 'Marked delivered by Admin');
  }
};
