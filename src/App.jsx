import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { CartProvider } from './context/CartContext';
import ProtectedRoute from './routes/ProtectedRoute';
import ErrorBoundary from './components/common/ErrorBoundary';

// Layouts
import AdminLayout from './layouts/AdminLayout';
import SalesmanLayout from './layouts/SalesmanLayout';
import ShopkeeperLayout from './layouts/ShopkeeperLayout';

// Auth Pages
import Login from './pages/auth/Login';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import SalesmenList from './pages/admin/SalesmenList';
import CustomerList from './pages/admin/CustomerList';
import CustomerDetail from './pages/admin/CustomerDetail';
import RouteList from './pages/admin/RouteList';
import RouteDetail from './pages/admin/RouteDetail';
import ProductList from './pages/admin/ProductList';
import OrderList from './pages/admin/OrderList';
import OrderDetail from './pages/admin/OrderDetail';
import DeliveryManagement from './pages/admin/DeliveryManagement';
import PaymentList from './pages/admin/PaymentList';
import LedgerView from './pages/admin/LedgerView';
import Reports from './pages/admin/Reports';
import NotificationsPage from './pages/admin/NotificationsPage';
import SettingsPage from './pages/admin/SettingsPage';

// Salesman Pages
import SalesmanDashboard from './pages/salesman/SalesmanDashboard';
import CustomerVisit from './pages/salesman/CustomerVisit';
import CreateSalesmanOrder from './pages/salesman/CreateSalesmanOrder';

// Shopkeeper Pages
import ShopkeeperHome from './pages/shopkeeper/ShopkeeperHome';
import ShopkeeperProducts from './pages/shopkeeper/ShopkeeperProducts';
import ShopkeeperCart from './pages/shopkeeper/ShopkeeperCart';
import ShopkeeperOrders from './pages/shopkeeper/ShopkeeperOrders';
import ShopkeeperTracking from './pages/shopkeeper/ShopkeeperTracking';
import ShopkeeperPayments from './pages/shopkeeper/ShopkeeperPayments';
import ShopkeeperProfile from './pages/shopkeeper/ShopkeeperProfile';

import { useAuth } from './context/AuthContext';

const RootRedirect = () => {
  const { isAuthenticated, role } = useAuth();
  const currentRole = (role || '').toLowerCase();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (currentRole === 'salesman') return <Navigate to="/salesman/dashboard" replace />;
  if (currentRole === 'shopkeeper') return <Navigate to="/shopkeeper/home" replace />;
  return <Navigate to="/admin/dashboard" replace />;
};

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <ToastProvider>
            <CartProvider>
              <Routes>
                {/* Root Route */}
                <Route path="/" element={<RootRedirect />} />

                {/* Public Routes */}
                <Route path="/login" element={<Login />} />

                {/* Admin Portal Routes */}
                <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
                  <Route path="/admin" element={<AdminLayout />}>
                    <Route index element={<Navigate to="/admin/dashboard" replace />} />
                    <Route path="dashboard" element={<AdminDashboard />} />
                    <Route path="salesmen" element={<SalesmenList />} />
                    <Route path="customers" element={<CustomerList />} />
                    <Route path="customers/:id" element={<CustomerDetail />} />
                    <Route path="routes" element={<RouteList />} />
                    <Route path="routes/:id" element={<RouteDetail />} />
                    <Route path="products" element={<ProductList />} />
                    <Route path="orders" element={<OrderList />} />
                    <Route path="orders/:id" element={<OrderDetail />} />
                    <Route path="delivery" element={<DeliveryManagement />} />
                    <Route path="payments" element={<PaymentList />} />
                    <Route path="ledger" element={<LedgerView />} />
                    <Route path="reports" element={<Reports />} />
                    <Route path="notifications" element={<NotificationsPage />} />
                    <Route path="settings" element={<SettingsPage />} />
                  </Route>
                </Route>

                {/* Salesman Mobile UI Routes */}
                <Route element={<ProtectedRoute allowedRoles={['salesman']} />}>
                  <Route path="/salesman" element={<SalesmanLayout />}>
                    <Route index element={<Navigate to="/salesman/dashboard" replace />} />
                    <Route path="dashboard" element={<SalesmanDashboard />} />
                    <Route path="visit/:id" element={<CustomerVisit />} />
                    <Route path="create-order" element={<CreateSalesmanOrder />} />
                  </Route>
                </Route>

                {/* Shopkeeper B2B App Routes */}
                <Route element={<ProtectedRoute allowedRoles={['shopkeeper']} />}>
                  <Route path="/shopkeeper" element={<ShopkeeperLayout />}>
                    <Route index element={<Navigate to="/shopkeeper/home" replace />} />
                    <Route path="home" element={<ShopkeeperHome />} />
                    <Route path="products" element={<ShopkeeperProducts />} />
                    <Route path="cart" element={<ShopkeeperCart />} />
                    <Route path="orders" element={<ShopkeeperOrders />} />
                    <Route path="tracking/:id" element={<ShopkeeperTracking />} />
                    <Route path="payments" element={<ShopkeeperPayments />} />
                    <Route path="profile" element={<ShopkeeperProfile />} />
                  </Route>
                </Route>

                {/* Default Fallback Redirect */}
                <Route path="*" element={<RootRedirect />} />
              </Routes>
            </CartProvider>
          </ToastProvider>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
