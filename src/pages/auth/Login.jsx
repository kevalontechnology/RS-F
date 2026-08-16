import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { Shield, Smartphone, Store, Lock } from 'lucide-react';

const Login = () => {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState('admin');
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, setValue, formState: { errors } } = useForm({
    defaultValues: {
      email: 'admin@ravisales.com',
      password: 'AdminPassword123!'
    }
  });

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    if (role === 'admin') {
      setValue('email', 'admin@ravisales.com');
      setValue('password', 'AdminPassword123!');
    } else if (role === 'salesman') {
      setValue('email', 'rahul.salesman@ravisales.com');
      setValue('password', 'SalesmanPassword123!');
    } else if (role === 'shopkeeper') {
      setValue('email', 'patelstore@gmail.com');
      setValue('password', 'ShopkeeperPassword123!');
    }
  };

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const res = await login({ email: data.email, emailOrMobile: data.email, password: data.password, role: selectedRole });
      const userRole = (res?.user?.role || selectedRole).toLowerCase();
      showToast(`Logged in successfully as ${userRole.toUpperCase()}`, 'success');

      if (userRole === 'admin') navigate('/admin/dashboard', { replace: true });
      else if (userRole === 'salesman') navigate('/salesman/dashboard', { replace: true });
      else navigate('/shopkeeper/home', { replace: true });
    } catch (err) {
      showToast(err.message || 'Login failed. Please check credentials.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="bg-white rounded border border-slate-300 shadow-2xl w-full max-w-md overflow-hidden">
        {/* Branding Header */}
        <div className="bg-slate-950 p-6 text-center text-white border-b border-slate-800">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded bg-brand-600 font-extrabold text-xl mb-2">
            RS
          </div>
          <h1 className="text-lg font-bold tracking-wide">RAVI SALES ERP</h1>
          <p className="text-2xs text-slate-400 mt-1">Sales, Order, Route & Payment Management</p>
        </div>

        {/* Portal Role Selector Tabs */}
        <div className="grid grid-cols-3 bg-slate-100 border-b border-slate-200 p-1 text-2xs font-semibold text-slate-600">
          <button
            type="button"
            onClick={() => handleRoleSelect('admin')}
            className={`py-2 px-1 flex flex-col items-center gap-1 rounded transition-colors ${
              selectedRole === 'admin' ? 'bg-white text-brand-700 font-bold shadow-xs' : 'hover:text-slate-900'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>Admin</span>
          </button>
          <button
            type="button"
            onClick={() => handleRoleSelect('salesman')}
            className={`py-2 px-1 flex flex-col items-center gap-1 rounded transition-colors ${
              selectedRole === 'salesman' ? 'bg-white text-emerald-700 font-bold shadow-xs' : 'hover:text-slate-900'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span>Salesman</span>
          </button>
          <button
            type="button"
            onClick={() => handleRoleSelect('shopkeeper')}
            className={`py-2 px-1 flex flex-col items-center gap-1 rounded transition-colors ${
              selectedRole === 'shopkeeper' ? 'bg-white text-amber-700 font-bold shadow-xs' : 'hover:text-slate-900'
            }`}
          >
            <Store className="w-4 h-4" />
            <span>Shopkeeper</span>
          </button>
        </div>

        {/* Credentials Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
          <div className="p-2.5 rounded bg-slate-50 border border-slate-200 text-2xs text-slate-600">
            Selected Portal: <span className="font-bold text-slate-800 uppercase">{selectedRole}</span>
          </div>

          <Input
            label="Email or Employee Mobile"
            placeholder="enter email..."
            required
            error={errors.email}
            {...register('email', { required: 'Email/Mobile is required' })}
          />

          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            required
            error={errors.password}
            {...register('password', { required: 'Password is required' })}
          />

          <Button
            type="submit"
            variant="primary"
            size="lg"
            loading={loading}
            icon={Lock}
            className="w-full mt-2"
          >
            Sign In to System
          </Button>

          <div className="text-center text-3xs text-slate-400 pt-2 border-t border-slate-100">
            Internal Production System • ERP Security Standard v4.2
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
