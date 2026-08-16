import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import QuickRoleSwitcher from '../components/common/QuickRoleSwitcher';
import { useAuth } from '../context/AuthContext';
import { MapPin, ShoppingBag, Store, UserCheck, LogOut } from 'lucide-react';

const SalesmanLayout = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const navItems = [
    { label: "Today's Route", path: '/salesman/dashboard', icon: MapPin },
    { label: 'Create Order', path: '/salesman/create-order', icon: ShoppingBag },
    { label: 'Shops Queue', path: '/salesman/dashboard', icon: Store },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 text-slate-800 antialiased max-w-md mx-auto border-x border-slate-300 shadow-xl">
      <QuickRoleSwitcher />

      {/* Salesman Top Mobile Header */}
      <header className="bg-slate-900 text-white p-3 flex items-center justify-between sticky top-0 z-30 shadow-md">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center font-bold text-xs">
            {user?.name?.[0] || 'S'}
          </div>
          <div>
            <div className="text-xs font-bold">{user?.name || 'Rajesh Kumar'}</div>
            <div className="text-3xs text-emerald-400 font-medium">Salesman Mode • Route: Naranpura</div>
          </div>
        </div>
        <button
          onClick={logout}
          className="text-slate-400 hover:text-rose-400 p-1.5 rounded transition-colors"
          title="Logout"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 p-3 pb-20 overflow-y-auto">
        <Outlet />
      </main>

      {/* Mobile Salesman Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-slate-300 py-1.5 px-4 flex items-center justify-around z-30 shadow-lg">
        {navItems.map((item, idx) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={idx}
              to={item.path}
              className={`flex flex-col items-center gap-0.5 text-2xs font-semibold ${
                isActive ? 'text-emerald-600 font-bold' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-emerald-600' : 'text-slate-400'}`} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default SalesmanLayout;
