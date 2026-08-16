// Initial Mock Data Store for Ravi Sales ERP Management System

export const MOCK_SALESMEN = [
  { id: 'SM-001', employeeId: 'EMP-101', name: 'Rajesh Kumar', mobile: '+91 98765 43210', routeId: 'RT-001', routeName: 'Naranpura - Navrangpura', totalOrders: 142, totalSales: 485000, totalCollection: 420000, status: 'Active' },
  { id: 'SM-002', employeeId: 'EMP-102', name: 'Amit Shah', mobile: '+91 98250 11223', routeId: 'RT-002', routeName: 'CG Road - Satellite', totalOrders: 118, totalSales: 390000, totalCollection: 360000, status: 'Active' },
  { id: 'SM-003', employeeId: 'EMP-003', name: 'Sanjay Patel', mobile: '+91 94260 55443', routeId: 'RT-003', routeName: 'SG Highway - Gota', totalOrders: 95, totalSales: 310000, totalCollection: 280000, status: 'Active' },
  { id: 'SM-004', employeeId: 'EMP-104', name: 'Vikas Verma', mobile: '+91 97129 88776', routeId: 'RT-004', routeName: 'Maninagar - Isanpur', totalOrders: 64, totalSales: 195000, totalCollection: 175000, status: 'Inactive' },
];

export const MOCK_ROUTES = [
  { id: 'RT-001', name: 'Naranpura - Navrangpura', area: 'North Zone', salesmanId: 'SM-001', salesmanName: 'Rajesh Kumar', totalCustomers: 18, totalOrders: 142, totalSales: 485000, status: 'Active' },
  { id: 'RT-002', name: 'CG Road - Satellite', area: 'West Zone', salesmanId: 'SM-002', salesmanName: 'Amit Shah', totalCustomers: 15, totalOrders: 118, totalSales: 390000, status: 'Active' },
  { id: 'RT-003', name: 'SG Highway - Gota', area: 'North West Zone', salesmanId: 'SM-003', salesmanName: 'Sanjay Patel', totalCustomers: 12, totalOrders: 95, totalSales: 310000, status: 'Active' },
  { id: 'RT-004', name: 'Maninagar - Isanpur', area: 'South Zone', salesmanId: 'SM-004', salesmanName: 'Vikas Verma', totalCustomers: 10, totalOrders: 64, totalSales: 195000, status: 'Active' },
];

export const MOCK_CUSTOMERS = [
  { 
    id: 'CUST-001', 
    shopName: 'Patel Store', 
    ownerName: 'Ramesh Patel', 
    mobile: '+91 98980 12345', 
    area: 'Naranpura', 
    routeId: 'RT-001', 
    routeName: 'Naranpura - Navrangpura', 
    salesmanId: 'SM-001', 
    salesmanName: 'Rajesh Kumar', 
    outstanding: 12500, 
    creditLimit: 50000, 
    status: 'Active', 
    address: '12, Ankur Complex, Naranpura Cross Roads, Ahmedabad',
    gps: '23.0612, 72.5411',
    lastVisitDate: '2026-08-15'
  },
  { 
    id: 'CUST-002', 
    shopName: 'Shreeji Mart', 
    ownerName: 'Jayeshbhai Shah', 
    mobile: '+91 98240 67890', 
    area: 'Navrangpura', 
    routeId: 'RT-001', 
    routeName: 'Naranpura - Navrangpura', 
    salesmanId: 'SM-001', 
    salesmanName: 'Rajesh Kumar', 
    outstanding: 8400, 
    creditLimit: 40000, 
    status: 'Active', 
    address: '45, Commerce College Road, Navrangpura, Ahmedabad',
    gps: '23.0375, 72.5526',
    lastVisitDate: '2026-08-14'
  },
  { 
    id: 'CUST-003', 
    shopName: 'Om Enterprise', 
    ownerName: 'Mahesh Sharma', 
    mobile: '+91 97234 11223', 
    area: 'CG Road', 
    routeId: 'RT-002', 
    routeName: 'CG Road - Satellite', 
    salesmanId: 'SM-002', 
    salesmanName: 'Amit Shah', 
    outstanding: 0, 
    creditLimit: 30000, 
    status: 'Active', 
    address: '89, Supermall, CG Road, Ahmedabad',
    gps: '23.0298, 72.5583',
    lastVisitDate: '2026-08-16'
  },
  { 
    id: 'CUST-004', 
    shopName: 'Jay Ambe Provision Store', 
    ownerName: 'Pankaj Varma', 
    mobile: '+91 99099 88776', 
    area: 'Satellite', 
    routeId: 'RT-002', 
    routeName: 'CG Road - Satellite', 
    salesmanId: 'SM-002', 
    salesmanName: 'Amit Shah', 
    outstanding: 18900, 
    creditLimit: 60000, 
    status: 'Active', 
    address: '101, Shivam Plaza, Satellite Road, Ahmedabad',
    gps: '23.0300, 72.5175',
    lastVisitDate: '2026-08-12'
  },
  { 
    id: 'CUST-005', 
    shopName: 'Mahadev Traders', 
    ownerName: 'Harish Joshi', 
    mobile: '+91 94270 44332', 
    area: 'Gota', 
    routeId: 'RT-003', 
    routeName: 'SG Highway - Gota', 
    salesmanId: 'SM-003', 
    salesmanName: 'Sanjay Patel', 
    outstanding: 5200, 
    creditLimit: 25000, 
    status: 'Active', 
    address: '15, Vandemataram Arcade, Gota, Ahmedabad',
    gps: '23.1021, 72.5342',
    lastVisitDate: '2026-08-10'
  }
];

export const MOCK_CATEGORIES = ['Groceries', 'Beverages', 'Spices & Masalas', 'Snacks & Namkeen', 'Personal Care', 'Dairy & Edible Oil'];

export const MOCK_PRODUCTS = [
  { 
    id: 'PRD-101', 
    name: 'Fortune Sunflower Oil 5L', 
    sku: 'SKU-OIL-5L', 
    category: 'Dairy & Edible Oil', 
    price: 680, 
    mrp: 750, 
    purchasePrice: 620,
    unit: 'Jar', 
    stock: 140, 
    minQty: 5, 
    lowStockThreshold: 30, 
    status: 'Active',
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200&auto=format&fit=crop&q=60'
  },
  { 
    id: 'PRD-102', 
    name: 'Aashirvaad Shuddh Chakki Atta 10kg', 
    sku: 'SKU-ATTA-10K', 
    category: 'Groceries', 
    price: 420, 
    mrp: 460, 
    purchasePrice: 380,
    unit: 'Bag', 
    stock: 210, 
    minQty: 2, 
    lowStockThreshold: 40, 
    status: 'Active',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=200&auto=format&fit=crop&q=60'
  },
  { 
    id: 'PRD-103', 
    name: 'Everest Turmeric Powder 500g', 
    sku: 'SKU-SP-TUR500', 
    category: 'Spices & Masalas', 
    price: 115, 
    mrp: 130, 
    purchasePrice: 95,
    unit: 'Packet', 
    stock: 18, 
    minQty: 10, 
    lowStockThreshold: 25, 
    status: 'Active',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=200&auto=format&fit=crop&q=60'
  },
  { 
    id: 'PRD-104', 
    name: 'Amul Butter 500g', 
    sku: 'SKU-BUT-500G', 
    category: 'Dairy & Edible Oil', 
    price: 265, 
    mrp: 275, 
    purchasePrice: 245,
    unit: 'Box', 
    stock: 85, 
    minQty: 5, 
    lowStockThreshold: 20, 
    status: 'Active',
    image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=200&auto=format&fit=crop&q=60'
  },
  { 
    id: 'PRD-105', 
    name: 'Tata Tea Gold 1kg', 
    sku: 'SKU-TEA-1KG', 
    category: 'Beverages', 
    price: 490, 
    mrp: 540, 
    purchasePrice: 440,
    unit: 'Pack', 
    stock: 62, 
    minQty: 4, 
    lowStockThreshold: 15, 
    status: 'Active',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=200&auto=format&fit=crop&q=60'
  },
  { 
    id: 'PRD-106', 
    name: 'Balaji Wafers Simply Salted 100g (Pack of 12)', 
    sku: 'SKU-SNK-WAF12', 
    category: 'Snacks & Namkeen', 
    price: 220, 
    mrp: 240, 
    purchasePrice: 190,
    unit: 'Bundle', 
    stock: 12, 
    minQty: 2, 
    lowStockThreshold: 20, 
    status: 'Active',
    image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=200&auto=format&fit=crop&q=60'
  }
];

export const MOCK_ORDERS = [
  {
    id: 'ORD-2026-0801',
    customerId: 'CUST-001',
    customerName: 'Patel Store',
    salesmanId: 'SM-001',
    salesmanName: 'Rajesh Kumar',
    routeId: 'RT-001',
    routeName: 'Naranpura - Navrangpura',
    amount: 14500,
    tax: 725,
    discount: 225,
    grandTotal: 15000,
    paidAmount: 5000,
    paymentStatus: 'PARTIAL',
    orderStatus: 'OUT FOR DELIVERY',
    deliveryStatus: 'IN TRANSIT',
    date: '2026-08-16',
    items: [
      { productId: 'PRD-101', name: 'Fortune Sunflower Oil 5L', price: 680, quantity: 15, total: 10200 },
      { productId: 'PRD-102', name: 'Aashirvaad Shuddh Chakki Atta 10kg', price: 420, quantity: 10, total: 4200 }
    ],
    address: '12, Ankur Complex, Naranpura Cross Roads, Ahmedabad',
    timeline: [
      { status: 'PLACED', date: '2026-08-16 08:30 AM', note: 'Order created by Rajesh Kumar' },
      { status: 'CONFIRMED', date: '2026-08-16 09:00 AM', note: 'Confirmed by Admin' },
      { status: 'PROCESSING', date: '2026-08-16 09:30 AM', note: 'Warehouse packing complete' },
      { status: 'READY FOR DELIVERY', date: '2026-08-16 10:00 AM', note: 'Dispatched to vehicle' },
      { status: 'OUT FOR DELIVERY', date: '2026-08-16 10:15 AM', note: 'Driver assigned' }
    ]
  },
  {
    id: 'ORD-2026-0802',
    customerId: 'CUST-002',
    customerName: 'Shreeji Mart',
    salesmanId: 'SM-001',
    salesmanName: 'Rajesh Kumar',
    routeId: 'RT-001',
    routeName: 'Naranpura - Navrangpura',
    amount: 8400,
    tax: 420,
    discount: 0,
    grandTotal: 8820,
    paidAmount: 8820,
    paymentStatus: 'PAID',
    orderStatus: 'DELIVERED',
    deliveryStatus: 'DELIVERED',
    date: '2026-08-16',
    items: [
      { productId: 'PRD-104', name: 'Amul Butter 500g', price: 265, quantity: 20, total: 5300 },
      { productId: 'PRD-103', name: 'Everest Turmeric Powder 500g', price: 115, quantity: 27, total: 3105 }
    ],
    address: '45, Commerce College Road, Navrangpura, Ahmedabad',
    timeline: [
      { status: 'PLACED', date: '2026-08-16 07:45 AM', note: 'Order placed by shopkeeper online' },
      { status: 'CONFIRMED', date: '2026-08-16 08:15 AM', note: 'Confirmed by Admin' },
      { status: 'PROCESSING', date: '2026-08-16 08:40 AM', note: 'Dispatched' },
      { status: 'READY FOR DELIVERY', date: '2026-08-16 09:00 AM', note: 'Loaded' },
      { status: 'OUT FOR DELIVERY', date: '2026-08-16 09:30 AM', note: 'En route' },
      { status: 'DELIVERED', date: '2026-08-16 10:10 AM', note: 'Received by Jayeshbhai Shah' }
    ]
  },
  {
    id: 'ORD-2026-0803',
    customerId: 'CUST-003',
    customerName: 'Om Enterprise',
    salesmanId: 'SM-002',
    salesmanName: 'Amit Shah',
    routeId: 'RT-002',
    routeName: 'CG Road - Satellite',
    amount: 19600,
    tax: 980,
    discount: 580,
    grandTotal: 20000,
    paidAmount: 0,
    paymentStatus: 'UNPAID',
    orderStatus: 'CONFIRMED',
    deliveryStatus: 'PENDING',
    date: '2026-08-16',
    items: [
      { productId: 'PRD-105', name: 'Tata Tea Gold 1kg', price: 490, quantity: 40, total: 19600 }
    ],
    address: '89, Supermall, CG Road, Ahmedabad',
    timeline: [
      { status: 'PLACED', date: '2026-08-16 09:10 AM', note: 'Order placed by Amit Shah' },
      { status: 'CONFIRMED', date: '2026-08-16 09:40 AM', note: 'Confirmed by Admin' }
    ]
  },
  {
    id: 'ORD-2026-0804',
    customerId: 'CUST-004',
    customerName: 'Jay Ambe Provision Store',
    salesmanId: 'SM-002',
    salesmanName: 'Amit Shah',
    routeId: 'RT-002',
    routeName: 'CG Road - Satellite',
    amount: 12800,
    tax: 640,
    discount: 0,
    grandTotal: 13440,
    paidAmount: 0,
    paymentStatus: 'UNPAID',
    orderStatus: 'PLACED',
    deliveryStatus: 'PENDING',
    date: '2026-08-16',
    items: [
      { productId: 'PRD-102', name: 'Aashirvaad Shuddh Chakki Atta 10kg', price: 420, quantity: 20, total: 8400 },
      { productId: 'PRD-106', name: 'Balaji Wafers Simply Salted 100g', price: 220, quantity: 20, total: 4400 }
    ],
    address: '101, Shivam Plaza, Satellite Road, Ahmedabad',
    timeline: [
      { status: 'PLACED', date: '2026-08-16 10:05 AM', note: 'Order placed by Shopkeeper app' }
    ]
  }
];

export const MOCK_PAYMENTS = [
  { id: 'PAY-1001', orderId: 'ORD-2026-0802', customerName: 'Shreeji Mart', amount: 8820, method: 'UPI', referenceNo: 'UPI9988112233', date: '2026-08-16 10:10 AM', status: 'Success' },
  { id: 'PAY-1002', orderId: 'ORD-2026-0801', customerName: 'Patel Store', amount: 5000, method: 'Cash', referenceNo: 'CASH-REC-01', date: '2026-08-16 08:30 AM', status: 'Success' },
  { id: 'PAY-1003', orderId: 'ORD-HIST-99', customerName: 'Mahadev Traders', amount: 10000, method: 'Cheque', referenceNo: 'CHQ-445566', date: '2026-08-15 04:30 PM', status: 'Success' },
  { id: 'PAY-1004', orderId: 'ORD-HIST-98', customerName: 'Jay Ambe Provision Store', amount: 15000, method: 'Bank Transfer', referenceNo: 'NEFT-887711', date: '2026-08-14 02:15 PM', status: 'Success' },
];

export const MOCK_LEDGER = [
  { id: 'LGD-001', customerId: 'CUST-001', customerName: 'Patel Store', date: '2026-08-10', description: 'Opening Balance', debit: 2500, credit: 0, balance: 2500 },
  { id: 'LGD-002', customerId: 'CUST-001', customerName: 'Patel Store', date: '2026-08-12', description: 'Order ORD-2026-0780 Bill', debit: 15000, credit: 0, balance: 17500 },
  { id: 'LGD-003', customerId: 'CUST-001', customerName: 'Patel Store', date: '2026-08-14', description: 'Payment Received (UPI)', debit: 0, credit: 10000, balance: 7500 },
  { id: 'LGD-004', customerId: 'CUST-001', customerName: 'Patel Store', date: '2026-08-16', description: 'Order ORD-2026-0801 Bill', debit: 15000, credit: 0, balance: 22500 },
  { id: 'LGD-005', customerId: 'CUST-001', customerName: 'Patel Store', date: '2026-08-16', description: 'Cash Received on Visit', debit: 0, credit: 10000, balance: 12500 },
];

export const MOCK_NOTIFICATIONS = [
  { id: 'NOTIF-1', title: 'New Order Received', message: 'Order #ORD-2026-0804 placed by Jay Ambe Provision Store (₹13,440)', time: '10 mins ago', type: 'order', read: false },
  { id: 'NOTIF-2', title: 'Payment Collected', message: 'Rajesh Kumar collected ₹5,000 cash from Patel Store', time: '1 hour ago', type: 'payment', read: false },
  { id: 'NOTIF-3', title: 'Low Stock Alert', message: 'Everest Turmeric Powder 500g stock is low (18 remaining)', time: '2 hours ago', type: 'stock', read: false },
  { id: 'NOTIF-4', title: 'Delivery Completed', message: 'Order #ORD-2026-0802 delivered to Shreeji Mart', time: '3 hours ago', type: 'delivery', read: true },
  { id: 'NOTIF-5', title: 'Route Summary', message: 'Salesman Amit Shah completed 8 visits out of 15', time: '4 hours ago', type: 'route', read: true }
];
