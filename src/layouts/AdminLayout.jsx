import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Breadcrumb from '../components/common/Breadcrumb';
import QuickRoleSwitcher from '../components/common/QuickRoleSwitcher';
import { reportService } from '../services/report.service';
import {
  LayoutDashboard,
  Users,
  Store,
  MapPin,
  Package,
  ShoppingBag,
  Truck,
  CreditCard,
  BookOpen,
  BarChart3,
  Bell,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Search,
  User,
  Tags
} from 'lucide-react';

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    reportService.getNotifications().then(res => setNotifications(res.data || []));
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  const menuItems = [
    { label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Salesmen', path: '/admin/salesmen', icon: Users },
    { label: 'Customers', path: '/admin/customers', icon: Store },
    { label: 'Routes', path: '/admin/routes', icon: MapPin },
    { label: 'Products', path: '/admin/products', icon: Package },
    { label: 'Orders', path: '/admin/orders', icon: ShoppingBag },
    { label: 'Delivery', path: '/admin/delivery', icon: Truck },
    { label: 'Payments', path: '/admin/payments', icon: CreditCard },
    { label: 'Ledger', path: '/admin/ledger', icon: BookOpen },
    { label: 'Reports', path: '/admin/reports', icon: BarChart3 },
    { label: 'Notifications', path: '/admin/notifications', icon: Bell, badge: unreadCount },
    { label: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  const handleGlobalSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/admin/orders?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-erp-bg text-slate-800 antialiased">
      <QuickRoleSwitcher />

      <div className="flex flex-1 overflow-hidden">
        {/* Mobile Sidebar Overlay */}
        {mobileOpen && (
          <div
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-slate-900/60 z-40 lg:hidden"
          />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed lg:static inset-y-0 left-0 z-40 bg-erp-sidebar text-slate-300 flex flex-col transition-all duration-300 ${
            collapsed ? 'w-16' : 'w-60'
          } ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
        >
          {/* Sidebar Header */}
          <div className="h-14 flex items-center justify-between px-4 bg-slate-950 border-b border-slate-800">
            {!collapsed && (
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded bg-brand-600 flex items-center justify-center font-bold text-white text-xs">
                  RS
                </div>
                <span className="font-bold text-white text-sm tracking-wide">RAVI SALES</span>
              </div>
            )}
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="hidden lg:flex p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white"
              title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
            >
              {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileOpen(false)}
              className="lg:hidden p-1 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Sidebar Menu Links */}
          <div className="flex-1 overflow-y-auto py-3 space-y-1 px-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname.startsWith(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2 rounded text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-erp-sidebarActive text-white font-semibold'
                      : 'hover:bg-erp-sidebarHover text-slate-300'
                  }`}
                  title={collapsed ? item.label : undefined}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {!collapsed && <span className="flex-1 truncate">{item.label}</span>}
                  {!collapsed && item.badge > 0 && (
                    <span className="bg-rose-600 text-white text-3xs font-bold px-1.5 py-0.2 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* User Profile Footer */}
          <div className="p-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
            {!collapsed && (
              <div className="flex items-center gap-2 overflow-hidden">
                <div className="w-7 h-7 rounded-full bg-slate-700 flex items-center justify-center text-white text-xs font-bold">
                  {user?.name?.[0] || 'A'}
                </div>
                <div className="flex flex-col overflow-hidden text-2xs">
                  <span className="font-semibold text-white truncate">{user?.name || 'Admin'}</span>
                  <span className="text-slate-400 truncate">{user?.email || 'admin@ravisales.com'}</span>
                </div>
              </div>
            )}
            <button
              onClick={logout}
              className="p-1.5 rounded hover:bg-rose-900/50 text-slate-400 hover:text-rose-300 transition-colors"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Top Header */}
          <header className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-4 z-10 shrink-0">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileOpen(true)}
                className="lg:hidden p-1.5 rounded text-slate-600 hover:bg-slate-100"
              >
                <Menu className="w-5 h-5" />
              </button>

              {/* Global Search Bar */}
              <form onSubmit={handleGlobalSearch} className="relative w-48 sm:w-80">
                <Search className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search orders, customers, SKU..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="erp-input pl-8 py-1 bg-slate-50 focus:bg-white text-xs"
                />
              </form>
            </div>

            {/* Right Controls: Notifications & Profile */}
            <div className="flex items-center gap-3">
              {/* Notifications Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifDropdown(!showNotifDropdown)}
                  className="relative p-1.5 rounded hover:bg-slate-100 text-slate-600 transition-colors"
                  title="Notifications"
                >
                  <Bell className="w-4 h-4" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-600 ring-2 ring-white" />
                  )}
                </button>

                {showNotifDropdown && (
                  <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-300 rounded shadow-lg z-50 overflow-hidden text-xs">
                    <div className="flex items-center justify-between px-3 py-2 bg-slate-100 border-b border-slate-200">
                      <span className="font-bold text-slate-800">Notifications ({unreadCount})</span>
                      <Link
                        to="/admin/notifications"
                        onClick={() => setShowNotifDropdown(false)}
                        className="text-2xs text-brand-700 hover:underline"
                      >
                        View All
                      </Link>
                    </div>
                    <div className="max-h-64 overflow-y-auto divide-y divide-slate-100">
                      {notifications.map(n => (
                        <div key={n.id} className={`p-2.5 hover:bg-slate-50 ${!n.read ? 'bg-blue-50/50' : ''}`}>
                          <div className="font-semibold text-slate-800 text-2xs">{n.title}</div>
                          <div className="text-slate-600 text-3xs mt-0.5">{n.message}</div>
                          <div className="text-slate-400 text-3xs mt-1">{n.time}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Admin Avatar */}
              <div className="flex items-center gap-2 border-l border-slate-200 pl-3">
                <div className="w-8 h-8 rounded bg-brand-700 text-white flex items-center justify-center text-xs font-bold">
                  ADM
                </div>
                <div className="hidden md:flex flex-col text-left">
                  <span className="text-xs font-bold text-slate-800 leading-none">{user?.name || 'Administrator'}</span>
                  <span className="text-3xs text-slate-500 mt-0.5">System Admin</span>
                </div>
              </div>
            </div>
          </header>

          {/* Breadcrumb Trail */}
          <Breadcrumb />

          {/* Page Body Viewport */}
          <main className="flex-1 overflow-y-auto p-4 sm:p-6 bg-erp-bg">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
