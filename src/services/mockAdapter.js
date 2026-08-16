import {
  MOCK_SALESMEN,
  MOCK_ROUTES,
  MOCK_CUSTOMERS,
  MOCK_CATEGORIES,
  MOCK_PRODUCTS,
  MOCK_ORDERS,
  MOCK_PAYMENTS,
  MOCK_LEDGER,
  MOCK_NOTIFICATIONS
} from './mockData';

// Stateful mock storage initialized in memory / localStorage
const loadStorage = (key, initial) => {
  try {
    const saved = localStorage.getItem(`ravi_mock_${key}`);
    return saved ? JSON.parse(saved) : initial;
  } catch {
    return initial;
  }
};

const saveStorage = (key, data) => {
  try {
    localStorage.setItem(`ravi_mock_${key}`, JSON.stringify(data));
  } catch {
    // ignore quota errors
  }
};

class MockAdapter {
  constructor() {
    this.salesmen = loadStorage('salesmen', MOCK_SALESMEN);
    this.routes = loadStorage('routes', MOCK_ROUTES);
    this.customers = loadStorage('customers', MOCK_CUSTOMERS);
    this.categories = loadStorage('categories', MOCK_CATEGORIES);
    this.products = loadStorage('products', MOCK_PRODUCTS);
    this.orders = loadStorage('orders', MOCK_ORDERS);
    this.payments = loadStorage('payments', MOCK_PAYMENTS);
    this.ledger = loadStorage('ledger', MOCK_LEDGER);
    this.notifications = loadStorage('notifications', MOCK_NOTIFICATIONS);
  }

  persist(key) {
    saveStorage(key, this[key]);
  }

  // --- AUTH ---
  login(email, password, role) {
    let name = 'Admin User';
    let userRole = role || 'admin';
    let id = 'USR-001';

    if (userRole === 'salesman') {
      name = 'Rajesh Kumar';
      id = 'SM-001';
    } else if (userRole === 'shopkeeper') {
      name = 'Ramesh Patel (Patel Store)';
      id = 'CUST-001';
    }

    const user = {
      id,
      name,
      email: email || `${userRole}@ravisales.com`,
      role: userRole,
      token: 'mock-jwt-token-' + Date.now()
    };
    return Promise.resolve(user);
  }

  // --- SALESMEN ---
  getSalesmen(filters = {}) {
    let list = [...this.salesmen];
    if (filters.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(s => s.name.toLowerCase().includes(q) || s.employeeId.toLowerCase().includes(q) || s.mobile.includes(q));
    }
    if (filters.status) {
      list = list.filter(s => s.status === filters.status);
    }
    return Promise.resolve({ data: list, total: list.length });
  }

  addSalesman(data) {
    const newSalesman = {
      id: `SM-00${this.salesmen.length + 1}`,
      employeeId: data.employeeId || `EMP-${100 + this.salesmen.length + 1}`,
      name: data.name,
      mobile: data.mobile,
      routeId: data.routeId || '',
      routeName: data.routeName || 'Unassigned',
      totalOrders: 0,
      totalSales: 0,
      totalCollection: 0,
      status: data.status || 'Active'
    };
    this.salesmen.unshift(newSalesman);
    this.persist('salesmen');
    return Promise.resolve(newSalesman);
  }

  updateSalesman(id, data) {
    const idx = this.salesmen.findIndex(s => s.id === id);
    if (idx !== -1) {
      this.salesmen[idx] = { ...this.salesmen[idx], ...data };
      this.persist('salesmen');
      return Promise.resolve(this.salesmen[idx]);
    }
    return Promise.reject(new Error('Salesman not found'));
  }

  // --- CUSTOMERS ---
  getCustomers(filters = {}) {
    let list = [...this.customers];
    if (filters.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(c => c.shopName.toLowerCase().includes(q) || c.ownerName.toLowerCase().includes(q) || c.mobile.includes(q) || c.area.toLowerCase().includes(q));
    }
    if (filters.routeId) {
      list = list.filter(c => c.routeId === filters.routeId);
    }
    if (filters.salesmanId) {
      list = list.filter(c => c.salesmanId === filters.salesmanId);
    }
    return Promise.resolve({ data: list, total: list.length });
  }

  getCustomerById(id) {
    const customer = this.customers.find(c => c.id === id);
    return Promise.resolve(customer || null);
  }

  addCustomer(data) {
    const newCustomer = {
      id: `CUST-00${this.customers.length + 1}`,
      shopName: data.shopName,
      ownerName: data.ownerName,
      mobile: data.mobile,
      area: data.area,
      routeId: data.routeId || 'RT-001',
      routeName: data.routeName || 'Naranpura - Navrangpura',
      salesmanId: data.salesmanId || 'SM-001',
      salesmanName: data.salesmanName || 'Rajesh Kumar',
      outstanding: 0,
      creditLimit: Number(data.creditLimit) || 30000,
      status: 'Active',
      address: data.address || '',
      gps: data.gps || '23.0225, 72.5714',
      lastVisitDate: 'Never'
    };
    this.customers.unshift(newCustomer);
    this.persist('customers');
    return Promise.resolve(newCustomer);
  }

  // --- ROUTES ---
  getRoutes() {
    return Promise.resolve({ data: [...this.routes] });
  }

  getRouteById(id) {
    const route = this.routes.find(r => r.id === id);
    if (!route) return Promise.resolve(null);
    const customers = this.customers.filter(c => c.routeId === id);
    return Promise.resolve({ ...route, customers });
  }

  addRoute(data) {
    const newRoute = {
      id: `RT-00${this.routes.length + 1}`,
      name: data.name,
      area: data.area,
      salesmanId: data.salesmanId,
      salesmanName: data.salesmanName || 'Rajesh Kumar',
      totalCustomers: 0,
      totalOrders: 0,
      totalSales: 0,
      status: 'Active'
    };
    this.routes.unshift(newRoute);
    this.persist('routes');
    return Promise.resolve(newRoute);
  }

  // --- PRODUCTS ---
  getProducts(filters = {}) {
    let list = [...this.products];
    if (filters.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }
    if (filters.category) {
      list = list.filter(p => p.category === filters.category);
    }
    if (filters.lowStock) {
      list = list.filter(p => p.stock <= p.lowStockThreshold);
    }
    return Promise.resolve({ data: list, total: list.length });
  }

  addProduct(data) {
    const newProduct = {
      id: `PRD-${100 + this.products.length + 1}`,
      name: data.name,
      sku: data.sku || `SKU-${Date.now().toString().slice(-4)}`,
      category: data.category || 'General',
      price: Number(data.price),
      mrp: Number(data.mrp),
      purchasePrice: Number(data.purchasePrice || data.price * 0.8),
      unit: data.unit || 'Pack',
      stock: Number(data.stock),
      minQty: Number(data.minQty) || 1,
      lowStockThreshold: Number(data.lowStockThreshold) || 10,
      status: data.status || 'Active',
      image: data.image || 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=200&auto=format&fit=crop&q=60'
    };
    this.products.unshift(newProduct);
    this.persist('products');
    return Promise.resolve(newProduct);
  }

  updateProduct(id, data) {
    const idx = this.products.findIndex(p => p.id === id);
    if (idx !== -1) {
      this.products[idx] = { ...this.products[idx], ...data };
      this.persist('products');
      return Promise.resolve(this.products[idx]);
    }
    return Promise.reject(new Error('Product not found'));
  }

  // --- ORDERS ---
  getOrders(filters = {}) {
    let list = [...this.orders];
    if (filters.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(o => o.id.toLowerCase().includes(q) || o.customerName.toLowerCase().includes(q) || o.salesmanName.toLowerCase().includes(q));
    }
    if (filters.orderStatus) {
      list = list.filter(o => o.orderStatus === filters.orderStatus);
    }
    if (filters.paymentStatus) {
      list = list.filter(o => o.paymentStatus === filters.paymentStatus);
    }
    if (filters.salesmanId) {
      list = list.filter(o => o.salesmanId === filters.salesmanId);
    }
    if (filters.customerId) {
      list = list.filter(o => o.customerId === filters.customerId);
    }
    return Promise.resolve({ data: list, total: list.length });
  }

  getOrderById(id) {
    const order = this.orders.find(o => o.id === id);
    return Promise.resolve(order || null);
  }

  // Backend authoritative calculation: input items -> server calculates prices, tax, total
  createOrder(orderPayload) {
    const customer = this.customers.find(c => c.id === orderPayload.customerId) || {
      shopName: orderPayload.customerName || 'Direct Customer',
      routeId: 'RT-001',
      routeName: 'Naranpura - Navrangpura',
      salesmanId: 'SM-001',
      salesmanName: 'Rajesh Kumar',
      address: 'Shop 12, Main Bazaar, Ahmedabad'
    };

    let subtotal = 0;
    const processedItems = orderPayload.items.map(item => {
      const prd = this.products.find(p => p.id === item.productId);
      const unitPrice = prd ? prd.price : item.price;
      const lineTotal = unitPrice * item.quantity;
      subtotal += lineTotal;
      return {
        productId: item.productId,
        name: prd ? prd.name : item.name,
        price: unitPrice,
        quantity: item.quantity,
        total: lineTotal
      };
    });

    const tax = Math.round(subtotal * 0.05); // 5% GST
    const discount = orderPayload.discount || 0;
    const grandTotal = subtotal + tax - discount;

    const newOrder = {
      id: `ORD-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      customerId: customer.id,
      customerName: customer.shopName,
      salesmanId: orderPayload.salesmanId || customer.salesmanId,
      salesmanName: orderPayload.salesmanName || customer.salesmanName,
      routeId: customer.routeId,
      routeName: customer.routeName,
      amount: subtotal,
      tax,
      discount,
      grandTotal,
      paidAmount: 0,
      paymentStatus: 'UNPAID',
      orderStatus: 'PLACED',
      deliveryStatus: 'PENDING',
      date: new Date().toISOString().split('T')[0],
      items: processedItems,
      address: customer.address,
      timeline: [
        { status: 'PLACED', date: new Date().toLocaleString(), note: 'Order submitted and total verified by server' }
      ]
    };

    this.orders.unshift(newOrder);
    this.persist('orders');

    // Add customer outstanding ledger
    const custIdx = this.customers.findIndex(c => c.id === customer.id);
    if (custIdx !== -1) {
      this.customers[custIdx].outstanding += grandTotal;
      this.persist('customers');
    }

    return Promise.resolve(newOrder);
  }

  updateOrderStatus(id, targetStatus, note = '') {
    const idx = this.orders.findIndex(o => o.id === id);
    if (idx !== -1) {
      const order = this.orders[idx];
      order.orderStatus = targetStatus;
      if (targetStatus === 'OUT FOR DELIVERY') {
        order.deliveryStatus = 'IN TRANSIT';
      } else if (targetStatus === 'DELIVERED' || targetStatus === 'COMPLETED') {
        order.deliveryStatus = 'DELIVERED';
      }
      order.timeline.push({
        status: targetStatus,
        date: new Date().toLocaleString(),
        note: note || `Status updated to ${targetStatus}`
      });
      this.persist('orders');
      return Promise.resolve(order);
    }
    return Promise.reject(new Error('Order not found'));
  }

  // --- PAYMENTS & LEDGER ---
  getPayments() {
    return Promise.resolve({ data: [...this.payments] });
  }

  recordPayment(payload) {
    const payment = {
      id: `PAY-${1000 + this.payments.length + 1}`,
      orderId: payload.orderId || 'DIRECT-REC',
      customerName: payload.customerName,
      amount: Number(payload.amount),
      method: payload.method,
      referenceNo: payload.referenceNo || `REF-${Date.now().toString().slice(-6)}`,
      date: new Date().toLocaleString(),
      status: 'Success'
    };
    this.payments.unshift(payment);
    this.persist('payments');

    // Update order paid amount if linked
    if (payload.orderId) {
      const oIdx = this.orders.findIndex(o => o.id === payload.orderId);
      if (oIdx !== -1) {
        const order = this.orders[oIdx];
        order.paidAmount += Number(payload.amount);
        if (order.paidAmount >= order.grandTotal) {
          order.paymentStatus = 'PAID';
        } else if (order.paidAmount > 0) {
          order.paymentStatus = 'PARTIAL';
        }
        this.persist('orders');
      }
    }

    // Deduct customer outstanding
    const cIdx = this.customers.findIndex(c => c.shopName === payload.customerName || c.id === payload.customerId);
    if (cIdx !== -1) {
      this.customers[cIdx].outstanding = Math.max(0, this.customers[cIdx].outstanding - Number(payload.amount));
      this.persist('customers');
    }

    // Add ledger entry
    const ledgerEntry = {
      id: `LGD-${100 + this.ledger.length + 1}`,
      customerId: payload.customerId || 'CUST-001',
      customerName: payload.customerName,
      date: new Date().toISOString().split('T')[0],
      description: `Payment Received (${payload.method}) - Ref ${payment.referenceNo}`,
      debit: 0,
      credit: Number(payload.amount),
      balance: cIdx !== -1 ? this.customers[cIdx].outstanding : 0
    };
    this.ledger.unshift(ledgerEntry);
    this.persist('ledger');

    return Promise.resolve(payment);
  }

  getLedger(customerId = null) {
    let list = [...this.ledger];
    if (customerId) {
      list = list.filter(l => l.customerId === customerId);
    }
    return Promise.resolve({ data: list });
  }

  // --- DASHBOARD & REPORTS ---
  getDashboardStats() {
    const totalOrders = this.orders.length;
    const today = new Date().toISOString().split('T')[0];
    const todayOrders = this.orders.filter(o => o.date === today);
    const todaySales = todayOrders.reduce((sum, o) => sum + o.grandTotal, 0);
    const pendingOrders = this.orders.filter(o => o.orderStatus !== 'DELIVERED' && o.orderStatus !== 'COMPLETED' && o.orderStatus !== 'CANCELLED').length;
    const deliveredOrders = this.orders.filter(o => o.orderStatus === 'DELIVERED' || o.orderStatus === 'COMPLETED').length;
    const pendingPayments = this.orders.filter(o => o.paymentStatus !== 'PAID').reduce((sum, o) => sum + (o.grandTotal - o.paidAmount), 0);

    return Promise.resolve({
      totalOrders,
      todayOrdersCount: todayOrders.length,
      todaySales,
      pendingOrders,
      deliveredOrders,
      pendingPayments,
      totalCustomers: this.customers.length,
      totalSalesmen: this.salesmen.length
    });
  }

  getNotifications() {
    return Promise.resolve({ data: [...this.notifications] });
  }
}

export const mockAdapter = new MockAdapter();
