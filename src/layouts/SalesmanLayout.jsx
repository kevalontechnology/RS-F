import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import QuickRoleSwitcher from '../components/common/QuickRoleSwitcher';
import { useAuth } from '../context/AuthContext';
import { MapPin, ShoppingBag, Store, LogOut, CheckCircle2, User } from 'lucide-react';

const SalesmanLayout = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const navItems = [
    { label: "Today's Route", path: '/salesman/dashboard', icon: MapPin },
    { label: 'Create Order', path: '/salesman/create-order', icon: ShoppingBag },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 text-slate-800 antialiased max-w-md mx-auto border-x border-slate-300 shadow-2xl">
      <QuickRoleSwitcher />

      {/* Salesman Top Mobile Header */}
      <header className="bg-slate-900 text-white p-3 flex items-center justify-between sticky top-0 z-30 shadow-md">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-emerald-600 border-2 border-emerald-400 flex items-center justify-center font-bold text-xs text-white shadow-xs">
            {user?.name?.[0] || 'S'}
          </div>
          <div>
            <div className="text-xs font-bold text-white flex items-center gap-1.5">
              <span>{user?.name || 'Rajesh Kumar'}</span>
              <span className="bg-emerald-500/20 text-emerald-300 text-3xs px-1.5 py-0.2 rounded font-mono border border-emerald-500/30">
                EMP-101
              </span>
            </div>
            <div className="text-3xs text-emerald-400 font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Route: Naranpura - Navrangpura</span>
            </div>
          </div>
        </div>

        <button
          onClick={logout}
          className="text-slate-400 hover:text-rose-400 p-1.5 rounded hover:bg-slate-800 transition-colors"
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
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-slate-900 text-white border-t border-slate-800 py-2 px-6 flex items-center justify-around z-30 shadow-2xl">
        {navItems.map((item, idx) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={idx}
              to={item.path}
              className={`flex flex-col items-center gap-1 text-2xs font-semibold transition-colors ${
                isActive ? 'text-emerald-400 font-extrabold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <div className={`p-1.5 rounded-lg ${isActive ? 'bg-emerald-950 text-emerald-400 border border-emerald-700/50' : ''}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default SalesmanLayout;
