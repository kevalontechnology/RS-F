import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import QuickRoleSwitcher from '../components/common/QuickRoleSwitcher';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { Home, Package, ShoppingCart, Clock, CreditCard, LogOut } from 'lucide-react';

const ShopkeeperLayout = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const { itemCount } = useCart();

  const navItems = [
    { label: 'Home', path: '/shopkeeper/home', icon: Home },
    { label: 'Products', path: '/shopkeeper/products', icon: Package },
    { label: 'Cart', path: '/shopkeeper/cart', icon: ShoppingCart, badge: itemCount },
    { label: 'Orders', path: '/shopkeeper/orders', icon: Clock },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 antialiased max-w-md mx-auto border-x border-slate-300 shadow-xl">
      <QuickRoleSwitcher />

      {/* Shopkeeper B2B Mobile Header */}
      <header className="bg-brand-900 text-white p-3 flex items-center justify-between sticky top-0 z-30 shadow-md">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-brand-600 flex items-center justify-center font-bold text-white text-xs">
            PS
          </div>
          <div>
            <div className="text-xs font-bold">{user?.name || 'Patel Store'}</div>
            <div className="text-3xs text-brand-300">B2B Wholesale Portal</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/shopkeeper/cart" className="relative p-1.5 text-white hover:text-brand-200">
            <ShoppingCart className="w-5 h-5" />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-amber-500 text-slate-950 font-extrabold text-3xs px-1.5 py-0.2 rounded-full border border-slate-900">
                {itemCount}
              </span>
            )}
          </Link>
          <button onClick={logout} className="text-brand-300 hover:text-rose-300 p-1" title="Logout">
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Content Body */}
      <main className="flex-1 p-3 pb-20 overflow-y-auto">
        <Outlet />
      </main>

      {/* Bottom Mobile Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-slate-300 py-1.5 px-4 flex items-center justify-around z-30 shadow-lg">
        {navItems.map((item, idx) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={idx}
              to={item.path}
              className={`relative flex flex-col items-center gap-0.5 text-2xs font-semibold ${
                isActive ? 'text-brand-700 font-bold' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-brand-700' : 'text-slate-400'}`} />
              <span>{item.label}</span>
              {item.badge > 0 && (
                <span className="absolute -top-1 -right-2 bg-rose-600 text-white font-bold text-3xs px-1 rounded-full">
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
