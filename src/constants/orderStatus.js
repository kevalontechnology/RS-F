// Order Status constants and valid state transition rules

export const ORDER_STATUS = {
  PLACED: 'PLACED',
  CONFIRMED: 'CONFIRMED',
  PROCESSING: 'PROCESSING',
  READY_FOR_DELIVERY: 'READY FOR DELIVERY',
  OUT_FOR_DELIVERY: 'OUT FOR DELIVERY',
  DELIVERED: 'DELIVERED',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED',
  RETURNED: 'RETURNED'
};

export const DELIVERY_STATUS = {
  PENDING: 'PENDING',
  ASSIGNED: 'ASSIGNED',
  IN_TRANSIT: 'IN TRANSIT',
  DELIVERED: 'DELIVERED',
  FAILED: 'FAILED'
};

export const PAYMENT_STATUS = {
  UNPAID: 'UNPAID',
  PARTIAL: 'PARTIAL',
  PAID: 'PAID'
};

// State Machine transitions allowed from each status
export const ALLOWED_TRANSITIONS = {
  [ORDER_STATUS.PLACED]: [ORDER_STATUS.CONFIRMED, ORDER_STATUS.CANCELLED],
  [ORDER_STATUS.CONFIRMED]: [ORDER_STATUS.PROCESSING, ORDER_STATUS.CANCELLED],
  [ORDER_STATUS.PROCESSING]: [ORDER_STATUS.READY_FOR_DELIVERY, ORDER_STATUS.CANCELLED],
  [ORDER_STATUS.READY_FOR_DELIVERY]: [ORDER_STATUS.OUT_FOR_DELIVERY, ORDER_STATUS.CANCELLED],
  [ORDER_STATUS.OUT_FOR_DELIVERY]: [ORDER_STATUS.DELIVERED, ORDER_STATUS.RETURNED],
  [ORDER_STATUS.DELIVERED]: [ORDER_STATUS.COMPLETED, ORDER_STATUS.RETURNED],
  [ORDER_STATUS.COMPLETED]: [],
  [ORDER_STATUS.CANCELLED]: [],
  [ORDER_STATUS.RETURNED]: []
};

// Status Badge Config (colors matching Section 2 Color System & Section 10 UI)
export const STATUS_CONFIG = {
  [ORDER_STATUS.PLACED]: { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-300', label: 'Placed' },
  [ORDER_STATUS.CONFIRMED]: { bg: 'bg-cyan-100', text: 'text-cyan-800', border: 'border-cyan-300', label: 'Confirmed' },
  [ORDER_STATUS.PROCESSING]: { bg: 'bg-indigo-100', text: 'text-indigo-800', border: 'border-indigo-300', label: 'Processing' },
  [ORDER_STATUS.READY_FOR_DELIVERY]: { bg: 'bg-amber-100', text: 'text-amber-800', border: 'border-amber-300', label: 'Ready for Delivery' },
  [ORDER_STATUS.OUT_FOR_DELIVERY]: { bg: 'bg-orange-100', text: 'text-orange-800', border: 'border-orange-300', label: 'Out for Delivery' },
  [ORDER_STATUS.DELIVERED]: { bg: 'bg-emerald-100', text: 'text-emerald-800', border: 'border-emerald-300', label: 'Delivered' },
  [ORDER_STATUS.COMPLETED]: { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-300', label: 'Completed' },
  [ORDER_STATUS.CANCELLED]: { bg: 'bg-rose-100', text: 'text-rose-800', border: 'border-rose-300', label: 'Cancelled' },
  [ORDER_STATUS.RETURNED]: { bg: 'bg-purple-100', text: 'text-purple-800', border: 'border-purple-300', label: 'Returned' },

  // Payment statuses
  [PAYMENT_STATUS.UNPAID]: { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-300', label: 'Unpaid' },
  [PAYMENT_STATUS.PARTIAL]: { bg: 'bg-yellow-100', text: 'text-yellow-800', border: 'border-yellow-300', label: 'Partial' },
  [PAYMENT_STATUS.PAID]: { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-300', label: 'Paid' }
};

export const isValidTransition = (currentStatus, targetStatus) => {
  const allowed = ALLOWED_TRANSITIONS[currentStatus];
  return allowed ? allowed.includes(targetStatus) : false;
};
