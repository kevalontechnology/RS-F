import React, { useState, useEffect } from 'react';
import { customerService } from '../../services/customer.service';
import { useAuth } from '../../context/AuthContext';
import Loader from '../../components/common/Loader';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { Store, User, Phone, MapPin, Shield, LogOut } from 'lucide-react';

const ShopkeeperProfile = () => {
  const { user, logout } = useAuth();
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    customerService.getById('CUST-001').then(res => setCustomer(res)).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader message="Loading Profile Info..." />;

  return (
    <div className="space-y-3">
      {/* Profile Header */}
      <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-xs flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-brand-900 text-white font-extrabold text-lg flex items-center justify-center shadow-xs">
          {customer?.shopName?.[0] || 'P'}
        </div>
        <div>
          <h2 className="font-extrabold text-slate-900 text-sm">{customer?.shopName || 'Patel Store'}</h2>
          <p className="text-2xs text-slate-500 font-semibold">Owner: {customer?.ownerName || 'Ramesh Patel'}</p>
          <div className="mt-1">
            <Badge status={customer?.status || 'Active'} />
          </div>
        </div>
      </div>

      {/* Account Profile Details */}
      <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-xs space-y-3 text-xs">
        <h3 className="font-bold text-slate-800 uppercase tracking-wider text-2xs border-b border-slate-100 pb-2">
          Shop Account Profile
        </h3>

        <div className="space-y-2 text-xs">
          <div className="flex justify-between border-b border-slate-100 pb-2">
            <span className="text-slate-500">Customer ID:</span>
            <span className="font-mono font-bold text-slate-800">{customer?.id}</span>
          </div>
          <div className="flex justify-between border-b border-slate-100 pb-2">
            <span className="text-slate-500">Mobile Number:</span>
            <span className="font-bold text-slate-800">{customer?.mobile}</span>
          </div>
          <div className="flex justify-between border-b border-slate-100 pb-2">
            <span className="text-slate-500">Area Suburb:</span>
            <span className="font-bold text-slate-800">{customer?.area}</span>
          </div>
          <div className="flex justify-between border-b border-slate-100 pb-2">
            <span className="text-slate-500">Assigned Route:</span>
            <span className="font-bold text-brand-700">{customer?.routeName}</span>
          </div>
          <div className="flex justify-between border-b border-slate-100 pb-2">
            <span className="text-slate-500">Assigned Field Salesman:</span>
            <span className="font-bold text-slate-800">{customer?.salesmanName}</span>
          </div>
          <div className="flex justify-between border-b border-slate-100 pb-2">
            <span className="text-slate-500">Credit Limit:</span>
            <span className="font-mono font-bold text-slate-900">₹{customer?.creditLimit?.toLocaleString()}</span>
          </div>
        </div>

        <div className="pt-2">
          <Button variant="danger" size="md" icon={LogOut} onClick={logout} className="w-full justify-center">
            Log Out of Shopkeeper Portal
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ShopkeeperProfile;
