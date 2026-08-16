import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import QuickRoleSwitcher from '../components/common/QuickRoleSwitcher';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { Home, Package, ShoppingCart, Clock, CreditCard, User, LogOut } from 'lucide-react';

const ShopkeeperLayout = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const { itemCount } = useCart();

  // Section 14 Required Tabs: Home, Products, Cart, Orders, Payments, Profile
  const navItems = [
    { label: 'Home', path: '/shopkeeper/home', icon: Home },
    { label: 'Products', path: '/shopkeeper/products', icon: Package },
    { label: 'Cart', path: '/shopkeeper/cart', icon: ShoppingCart, badge: itemCount },
    { label: 'Orders', path: '/shopkeeper/orders', icon: Clock },
    { label: 'Payments', path: '/shopkeeper/payments', icon: CreditCard },
    { label: 'Profile', path: '/shopkeeper/profile', icon: User },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 text-slate-800 antialiased max-w-md mx-auto border-x border-slate-300 shadow-2xl">
      <QuickRoleSwitcher />

      {/* Shopkeeper B2B Mobile Header */}
      <header className="bg-brand-950 text-white p-3 flex items-center justify-between sticky top-0 z-30 shadow-md">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded bg-brand-600 border border-brand-400 flex items-center justify-center font-bold text-white text-xs shadow-xs">
            PS
          </div>
          <div>
            <div className="text-xs font-bold text-white">{user?.name || 'Patel Store'}</div>
            <div className="text-3xs text-brand-300 font-medium">B2B Wholesale Portal • Naranpura</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link to="/shopkeeper/cart" className="relative p-1.5 text-white hover:text-brand-200" title="Shopping Cart">
            <ShoppingCart className="w-5 h-5" />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-amber-500 text-slate-950 font-extrabold text-3xs px-1.5 py-0.2 rounded-full border border-slate-950">
                {itemCount}
              </span>
            )}
          </Link>
          <button onClick={logout} className="text-slate-400 hover:text-rose-300 p-1" title="Logout">
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Content Body */}
      <main className="flex-1 p-3 pb-20 overflow-y-auto">
        <Outlet />
      </main>

      {/* Bottom Mobile Navigation (Section 14) */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-brand-950 text-white border-t border-brand-900 py-1.5 px-2 flex items-center justify-around z-30 shadow-2xl">
        {navItems.map((item, idx) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={idx}
              to={item.path}
              className={`relative flex flex-col items-center gap-0.5 text-3xs font-bold transition-colors ${
                isActive ? 'text-amber-400 font-extrabold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <div className={`p-1 rounded-lg ${isActive ? 'bg-brand-900 text-amber-400 border border-brand-700/50' : ''}`}>
                <Icon className="w-4 h-4" />
              </div>
              <span>{item.label}</span>
              {item.badge > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-600 text-white font-extrabold text-3xs px-1 rounded-full border border-slate-900">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default ShopkeeperLayout;
