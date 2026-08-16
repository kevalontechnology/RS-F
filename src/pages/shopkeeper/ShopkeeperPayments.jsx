import React, { useState, useEffect } from 'react';
import { paymentService } from '../../services/payment.service';
import { customerService } from '../../services/customer.service';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import { CreditCard, DollarSign, ArrowLeft } from 'lucide-react';

const ShopkeeperPayments = () => {
  const [payments, setPayments] = useState([]);
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      customerService.getById('CUST-001'),
      paymentService.getAll()
    ]).then(([custRes, payRes]) => {
      setCustomer(custRes);
      setPayments((payRes.data || []).filter(p => p.customerName === custRes?.shopName));
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader message="Loading Payment Receipts..." />;

  return (
    <div className="space-y-3">
      {/* Financial Health Header */}
      <div className="bg-slate-900 text-white p-3.5 rounded-lg shadow-md space-y-2">
        <div className="flex justify-between items-center border-b border-slate-800 pb-2">
          <span className="text-3xs text-slate-400 font-bold uppercase tracking-wider">Shop Financial Ledger</span>
          <span className="bg-emerald-500/20 text-emerald-300 text-3xs font-extrabold px-2 py-0.5 rounded border border-emerald-500/30">
            Credit Account Active
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
          <div className="bg-slate-800 p-2.5 rounded border border-slate-700/50">
            <span className="text-3xs text-slate-400 block font-semibold">Total Outstanding Debt</span>
            <span className="font-extrabold text-rose-400 text-sm mt-0.5 block font-mono">
              ₹{customer?.outstanding?.toLocaleString() || '12,500'}
            </span>
          </div>
          <div className="bg-slate-800 p-2.5 rounded border border-slate-700/50">
            <span className="text-3xs text-slate-400 block font-semibold">Sanctioned Credit Limit</span>
            <span className="font-extrabold text-white text-sm mt-0.5 block font-mono">
              ₹{customer?.creditLimit?.toLocaleString() || '50,000'}
            </span>
          </div>
        </div>
      </div>

      {/* Payment History List (Section 17) */}
      <div className="space-y-2">
        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider px-1">
          Payment Collection Receipts ({payments.length})
        </h3>

        {payments.length === 0 ? (
          <EmptyState title="No Payment Receipts" message="No payment transactions recorded yet." />
        ) : (
          payments.map(p => (
            <div key={p.id} className="p-3 bg-white border border-slate-200 rounded-lg shadow-2xs space-y-1.5 text-xs">
              <div className="flex items-center justify-between font-bold">
                <span className="font-mono text-brand-700">{p.id}</span>
                <span className="text-emerald-700 font-mono font-extrabold">₹{p.amount?.toLocaleString()}</span>
              </div>

              <div className="flex justify-between text-2xs text-slate-600">
                <span>Method: <strong>{p.method}</strong></span>
                <span>Ref: <strong className="font-mono">{p.referenceNo}</strong></span>
              </div>

              <div className="flex justify-between items-center text-3xs text-slate-400 pt-1 border-t border-slate-100">
                <span>Date: {p.date}</span>
                <Badge status="Active" />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ShopkeeperPayments;
