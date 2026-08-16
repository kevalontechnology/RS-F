import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { customerService } from '../../services/customer.service';
import { orderService } from '../../services/order.service';
import { paymentService } from '../../services/payment.service';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';
import Select from '../../components/common/Select';
import Loader from '../../components/common/Loader';
import {
  ArrowLeft,
  ShoppingBag,
  DollarSign,
  CheckCircle2,
  Store,
  Phone,
  MapPin,
  Clock,
  Navigation,
  FileText
} from 'lucide-react';

const CustomerVisit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { setSelectedCustomer } = useCart();
  const { showToast } = useToast();

  const [shop, setShop] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Payment Modal State
  const [isPayOpen, setIsPayOpen] = useState(false);
  const [payAmount, setPayAmount] = useState('');
  const [payMethod, setPayMethod] = useState('Cash');
  const [payRef, setPayRef] = useState('');
  const [submittingPay, setSubmittingPay] = useState(false);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      customerService.getById(id),
      orderService.getAll({ customerId: id })
    ]).then(([shopRes, ordersRes]) => {
      setShop(shopRes);
      setOrders(ordersRes.data || []);
    }).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader message="Opening Shop Visit File..." />;
  if (!shop) return <div className="text-xs text-slate-500">Shop record not found.</div>;

  const handleStartOrder = () => {
    setSelectedCustomer(shop);
    navigate('/salesman/create-order');
  };

  const handleRecordPayment = async (e) => {
    e.preventDefault();
    if (!payAmount) return;
    setSubmittingPay(true);
    try {
      await paymentService.recordPayment({
        customerId: shop.id,
        customerName: shop.shopName,
        amount: Number(payAmount),
        method: payMethod,
        referenceNo: payRef || `CASH-SM-${Date.now().toString().slice(-4)}`
      });
      showToast(`Collected ₹${payAmount} from ${shop.shopName}`, 'success');
      setIsPayOpen(false);
      setPayAmount('');
      setPayRef('');
      // Reload shop details
      const updated = await customerService.getById(id);
      setShop(updated);
    } catch (err) {
      showToast(err.message || 'Payment collection failed', 'error');
    } finally {
      setSubmittingPay(false);
    }
  };

  const handleCompleteVisit = () => {
    showToast(`Visit for ${shop.shopName} marked as COMPLETE`, 'success');
    navigate('/salesman/dashboard');
  };

  const creditUsedPct = Math.min(100, Math.round(((shop.outstanding || 0) / (shop.creditLimit || 50000)) * 100));

  return (
    <div className="space-y-3">
      {/* Top Navigation Bar */}
      <div className="flex items-center justify-between bg-white p-3 rounded-lg border border-slate-200 shadow-xs">
        <Button variant="outline" size="sm" icon={ArrowLeft} onClick={() => navigate('/salesman/dashboard')}>
          Back to Beat Queue
        </Button>
        <div className="text-right">
          <span className="text-3xs text-emerald-600 font-extrabold uppercase tracking-wider block">Active Field Visit</span>
          <span className="font-bold text-xs text-slate-900">{shop.shopName}</span>
        </div>
      </div>

      {/* Section 12 Required Shop Information Card */}
      <div className="bg-white p-3.5 rounded-lg border border-slate-200 shadow-xs space-y-3">
        <div className="flex justify-between items-start border-b border-slate-100 pb-2.5">
          <div>
            <h2 className="font-extrabold text-slate-900 text-sm">{shop.shopName}</h2>
            <div className="text-2xs text-slate-600 font-semibold mt-0.5">Owner: {shop.ownerName}</div>
            <a href={`tel:${shop.mobile}`} className="text-3xs text-brand-700 font-bold inline-flex items-center gap-1 mt-0.5">
              <Phone className="w-3 h-3" />
              <span>{shop.mobile}</span>
            </a>
          </div>
          <Badge status={shop.status} />
        </div>

        {/* Financial & Credit Health Grid */}
        <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-2.5 rounded border border-slate-200">
          <div>
            <span className="text-3xs text-slate-500 font-bold uppercase block">Current Outstanding</span>
            <span className={`font-extrabold text-sm ${shop.outstanding > 0 ? 'text-rose-700 font-mono' : 'text-emerald-700 font-mono'}`}>
              ₹{shop.outstanding?.toLocaleString()}
            </span>
          </div>
          <div>
            <span className="text-3xs text-slate-500 font-bold uppercase block">Sanctioned Credit Limit</span>
            <span className="font-bold text-slate-900 text-sm font-mono">₹{shop.creditLimit?.toLocaleString()}</span>
          </div>

          <div className="col-span-2 space-y-1 pt-1 border-t border-slate-200">
            <div className="flex justify-between text-3xs text-slate-600 font-semibold">
              <span>Credit Usage Ratio</span>
              <span>{creditUsedPct}%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  creditUsedPct > 80 ? 'bg-rose-600' : creditUsedPct > 50 ? 'bg-amber-500' : 'bg-emerald-600'
                }`}
                style={{ width: `${creditUsedPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Address & Last Visit Meta */}
        <div className="space-y-1 text-3xs text-slate-600 border-t border-slate-100 pt-2">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
            <span>{shop.address || 'Ankur Cross Roads, Naranpura, Ahmedabad'}</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-500">
            <Clock className="w-3 h-3 text-slate-400 shrink-0" />
            <span>Last Field Visit: <strong>{shop.lastVisitDate || '2026-08-15'}</strong></span>
          </div>
        </div>
      </div>

      {/* Section 12 Required Action Buttons (CREATE ORDER, COLLECT PAYMENT, COMPLETE VISIT) */}
      <div className="space-y-2 pt-1">
        <Button
          variant="primary"
          size="lg"
          icon={ShoppingBag}
          onClick={handleStartOrder}
          className="w-full justify-center py-3 text-xs font-bold uppercase tracking-wider shadow-md bg-brand-700 hover:bg-brand-800"
        >
          CREATE NEW SALES ORDER
        </Button>

        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="warning"
            size="md"
            icon={DollarSign}
            onClick={() => {
              setPayAmount(shop.outstanding.toString());
              setIsPayOpen(true);
            }}
            className="justify-center py-2.5 font-bold uppercase text-2xs"
          >
            COLLECT PAYMENT
          </Button>

          <Button
            variant="success"
            size="md"
            icon={CheckCircle2}
            onClick={handleCompleteVisit}
            className="justify-center py-2.5 font-bold uppercase text-2xs"
          >
            COMPLETE VISIT
          </Button>
        </div>
      </div>

      {/* Section 12 Previous Orders Summary */}
      <div className="bg-white p-3.5 rounded-lg border border-slate-200 shadow-xs space-y-2.5">
        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b border-slate-100 pb-1.5">
          Previous Orders History ({orders.length})
        </h3>
        <div className="space-y-2">
          {orders.map(o => (
            <div key={o.id} className="p-2.5 bg-slate-50 rounded border border-slate-200 text-2xs space-y-1.5">
              <div className="flex justify-between font-bold">
                <span className="font-mono text-brand-700">{o.id}</span>
                <span className="text-slate-900 font-mono">₹{o.grandTotal?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-3xs text-slate-500">
                <span>Date: {o.date}</span>
                <div className="flex gap-1">
                  <Badge status={o.orderStatus} />
                  <Badge status={o.paymentStatus} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Collect Payment Modal */}
      <Modal isOpen={isPayOpen} onClose={() => setIsPayOpen(false)} title={`Collect Payment: ${shop.shopName}`}>
        <form onSubmit={handleRecordPayment} className="space-y-3">
          <div className="p-2.5 bg-slate-50 border border-slate-200 rounded text-xs space-y-1">
            <div className="flex justify-between text-slate-600">
              <span>Current Outstanding:</span>
              <span className="font-bold text-rose-700 font-mono">₹{shop.outstanding?.toLocaleString()}</span>
            </div>
          </div>

          <Input
            label="Collection Amount (₹)"
            type="number"
            value={payAmount}
            onChange={(e) => setPayAmount(e.target.value)}
            required
          />

          <Select
            label="Payment Mode"
            value={payMethod}
            onChange={(e) => setPayMethod(e.target.value)}
            options={['Cash', 'UPI', 'Cheque', 'Bank Transfer']}
          />

          <Input
            label="Reference / Cheque / Receipt No"
            placeholder="e.g. CASH-REC-01 or UPI998811"
            value={payRef}
            onChange={(e) => setPayRef(e.target.value)}
          />

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200">
            <Button variant="outline" onClick={() => setIsPayOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="success" loading={submittingPay}>
              Post Collection Receipt
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default CustomerVisit;
