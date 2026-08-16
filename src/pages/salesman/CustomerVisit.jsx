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
import { ArrowLeft, ShoppingBag, DollarSign, CheckCircle2, Store, Phone, MapPin, Clock } from 'lucide-react';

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
        referenceNo: `CASH-SM-${Date.now().toString().slice(-4)}`
      });
      showToast(`Collected ₹${payAmount} from ${shop.shopName}`, 'success');
      setIsPayOpen(false);
      setPayAmount('');
      // Reload shop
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

  return (
    <div className="space-y-3">
      {/* Top Header */}
      <div className="flex items-center justify-between bg-white p-3 rounded border border-slate-200 shadow-xs">
        <Button variant="outline" size="sm" icon={ArrowLeft} onClick={() => navigate('/salesman/dashboard')}>
          Back
        </Button>
        <div className="text-right">
          <span className="text-3xs text-slate-500 block">Active Visit</span>
          <span className="font-bold text-xs text-slate-800">{shop.shopName}</span>
        </div>
      </div>

      {/* Shop Information Card */}
      <div className="bg-white p-3 rounded border border-slate-200 shadow-xs space-y-2 text-xs">
        <div className="flex justify-between items-start border-b border-slate-100 pb-2">
          <div>
            <h2 className="font-bold text-slate-900 text-sm">{shop.shopName}</h2>
            <div className="text-2xs text-slate-600">Owner: {shop.ownerName}</div>
            <div className="text-2xs text-slate-500">{shop.mobile}</div>
          </div>
          <Badge status={shop.status} />
        </div>

        <div className="grid grid-cols-2 gap-2 text-2xs pt-1">
          <div>
            <span className="text-slate-500 block">Current Outstanding</span>
            <span className={`font-extrabold text-sm ${shop.outstanding > 0 ? 'text-rose-700' : 'text-emerald-700'}`}>
              ₹{shop.outstanding?.toLocaleString()}
            </span>
          </div>
          <div>
            <span className="text-slate-500 block">Credit Limit</span>
            <span className="font-bold text-slate-800 text-sm">₹{shop.creditLimit?.toLocaleString()}</span>
          </div>
        </div>

        <div className="text-3xs text-slate-500 pt-1 border-t border-slate-100">
          Shop Address: {shop.address || 'Ankur Cross Roads, Naranpura'}
        </div>
      </div>

      {/* Action Buttons (Section 12: CREATE ORDER, COLLECT PAYMENT, COMPLETE VISIT) */}
      <div className="grid grid-cols-1 gap-2">
        <Button
          variant="primary"
          size="lg"
          icon={ShoppingBag}
          onClick={handleStartOrder}
          className="w-full justify-center py-2.5 shadow-md"
        >
          CREATE NEW ORDER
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
            className="justify-center"
          >
            COLLECT PAYMENT
          </Button>

          <Button
            variant="success"
            size="md"
            icon={CheckCircle2}
            onClick={handleCompleteVisit}
            className="justify-center"
          >
            COMPLETE VISIT
          </Button>
        </div>
      </div>

      {/* Previous Orders List */}
      <div className="bg-white p-3 rounded border border-slate-200 shadow-xs space-y-2">
        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Previous Shop Orders</h3>
        <div className="space-y-2">
          {orders.map(o => (
            <div key={o.id} className="p-2.5 bg-slate-50 rounded border border-slate-200 text-2xs space-y-1">
              <div className="flex justify-between font-bold">
                <span className="font-mono text-brand-700">{o.id}</span>
                <span className="text-slate-900">₹{o.grandTotal?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-3xs text-slate-500">
                <span>{o.date}</span>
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
              <span>Outstanding Balance:</span>
              <span className="font-bold text-rose-700">₹{shop.outstanding?.toLocaleString()}</span>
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
            options={['Cash', 'UPI', 'Cheque']}
          />

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200">
            <Button variant="outline" onClick={() => setIsPayOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="success" loading={submittingPay}>
              Record Receipt
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default CustomerVisit;
