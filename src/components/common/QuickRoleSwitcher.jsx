import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { Shield, Smartphone, Store } from 'lucide-react';

const QuickRoleSwitcher = () => {
  const { role, switchRole } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleRoleChange = (newRole) => {
    switchRole(newRole);
    if (newRole === 'admin') navigate('/admin/dashboard');
    else if (newRole === 'salesman') navigate('/salesman/dashboard');
    else if (newRole === 'shopkeeper') navigate('/shopkeeper/products');
  };

  return (
    <div className="bg-slate-900 text-slate-200 text-2xs px-4 py-1.5 flex items-center justify-between border-b border-slate-800 select-none print:hidden">
      <div className="flex items-center gap-2">
        <span className="bg-brand-600 text-white px-1.5 py-0.5 rounded font-bold uppercase tracking-wider text-3xs">
          ERP VIEW ENGINE
        </span>
        <span className="text-slate-400 hidden sm:inline">Active Portal: <strong className="text-white uppercase">{role}</strong></span>
      </div>
      <div className="flex items-center gap-1">
        <button
          onClick={() => handleRoleChange('admin')}
          className={`px-2 py-0.5 rounded flex items-center gap-1 transition-colors ${
            role === 'admin' ? 'bg-brand-600 text-white font-bold' : 'hover:bg-slate-800 text-slate-400'
          }`}
        >
          <Shield className="w-3 h-3" />
          <span>Admin</span>
        </button>
        <button
          onClick={() => handleRoleChange('salesman')}
          className={`px-2 py-0.5 rounded flex items-center gap-1 transition-colors ${
            role === 'salesman' ? 'bg-emerald-600 text-white font-bold' : 'hover:bg-slate-800 text-slate-400'
          }`}
        >
          <Smartphone className="w-3 h-3" />
          <span>Salesman Mobile</span>
        </button>
        <button
          onClick={() => handleRoleChange('shopkeeper')}
          className={`px-2 py-0.5 rounded flex items-center gap-1 transition-colors ${
            role === 'shopkeeper' ? 'bg-amber-600 text-white font-bold' : 'hover:bg-slate-800 text-slate-400'
          }`}
        >
          <Store className="w-3 h-3" />
          <span>Shopkeeper App</span>
        </button>
      </div>
    </div>
  );
};

export default QuickRoleSwitcher;
