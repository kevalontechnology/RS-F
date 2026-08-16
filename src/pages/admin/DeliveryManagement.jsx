import React, { useState, useEffect } from 'react';
import { deliveryService } from '../../services/delivery.service';
import { paymentService } from '../../services/payment.service';
import { useToast } from '../../context/ToastContext';
import { useNavigate } from 'react-router-dom';
import Table from '../../components/common/Table';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';
import Select from '../../components/common/Select';
import { Truck, Navigation, CheckCircle2, DollarSign, Eye } from 'lucide-react';

const DeliveryManagement = () => {
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [deliveries, setDeliveries] = useState([]);
  const [loading, setLoading] = useState(true);

  // Record Payment Modal
  const [selectedDelivery, setSelectedDelivery] = useState(null);
  const [payAmount, setPayAmount] = useState('');
  const [payMethod, setPayMethod] = useState('Cash');
  const [payRef, setPayRef] = useState('');
  const [recordingPay, setRecordingPay] = useState(false);

  const fetchDeliveries = () => {
    setLoading(true);
    deliveryService.getTodayDeliveries().then(res => {
      setDeliveries(res.data || []);
    }).finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchDeliveries();
  }, []);

  const handleStartDelivery = async (id) => {
    try {
      await deliveryService.startDelivery(id);
      showToast(`Started delivery for Order #${id}`, 'success');
      fetchDeliveries();
    } catch (err) {
      showToast(err.message || 'Action failed', 'error');
    }
  };

  const handleMarkDelivered = async (id) => {
    try {
      await deliveryService.markDelivered(id, 'Delivered by Admin driver');
      showToast(`Order #${id} marked as DELIVERED`, 'success');
      fetchDeliveries();
    } catch (err) {
      showToast(err.message || 'Action failed', 'error');
    }
  };

  const handleOpenLocation = (address) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address || 'Naranpura Ahmedabad')}`;
    window.open(url, '_blank');
  };

  const handleOpenPayModal = (del) => {
    setSelectedDelivery(del);
    setPayAmount(Math.max(0, del.grandTotal - del.paidAmount).toString());
    setPayMethod('Cash');
    setPayRef(`CASH-DEL-${Date.now().toString().slice(-4)}`);
  };

  const handleRecordPayment = async () => {
    if (!selectedDelivery || !payAmount) return;
    setRecordingPay(true);
    try {
      await paymentService.recordPayment({
        orderId: selectedDelivery.id,
        customerName: selectedDelivery.customerName,
        amount: Number(payAmount),
        method: payMethod,
        referenceNo: payRef
      });
      showToast(`Payment of ₹${payAmount} recorded for Order #${selectedDelivery.id}`, 'success');
      setSelectedDelivery(null);
      fetchDeliveries();
    } catch (err) {
      showToast(err.message || 'Payment recording failed', 'error');
    } finally {
      setRecordingPay(false);
    }
  };

  const columns = [
    { header: 'Order ID', accessor: 'id', cell: (r) => <span className="font-mono font-bold text-brand-700">{r.id}</span> },
    { header: 'Customer', accessor: 'customerName', cell: (r) => <span className="font-bold text-slate-800">{r.customerName}</span> },
    { header: 'Address', accessor: 'address', cell: (r) => <span className="text-2xs text-slate-600 truncate max-w-[200px] block">{r.address}</span> },
    { header: 'Area / Route', accessor: 'routeName' },
    { header: 'Amount (₹)', accessor: 'grandTotal', cell: (r) => <span className="font-bold text-slate-900">₹{r.grandTotal?.toLocaleString()}</span> },
    { header: 'Payment', accessor: 'paymentStatus', cell: (r) => <Badge status={r.paymentStatus} /> },
    { header: 'Status', accessor: 'orderStatus', cell: (r) => <Badge status={r.orderStatus} /> },
    {
      header: 'Actions (Section 11)',
      cell: (r) => (
        <div className="flex flex-wrap items-center gap-1">
          <Button variant="outline" size="sm" icon={Eye} onClick={() => navigate(`/admin/orders/${r.id}`)} title="View Detail" />
          <Button variant="outline" size="sm" icon={Navigation} onClick={() => handleOpenLocation(r.address)} title="Open Location Map" />

          {r.orderStatus === 'READY FOR DELIVERY' && (
            <Button variant="primary" size="sm" icon={Truck} onClick={() => handleStartDelivery(r.id)}>
              Start Delivery
            </Button>
          )}

          {r.orderStatus === 'OUT FOR DELIVERY' && (
            <Button variant="success" size="sm" icon={CheckCircle2} onClick={() => handleMarkDelivered(r.id)}>
              Mark Delivered
            </Button>
          )}

          {r.paymentStatus !== 'PAID' && (
            <Button variant="warning" size="sm" icon={DollarSign} onClick={() => handleOpenPayModal(r)}>
              Record Payment
            </Button>
          )}
        </div>
      )
    }
  ];

  return (
    <div className="space-y-4">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-4 rounded border border-slate-200 shadow-xs">
        <div>
          <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wide">Today's Admin Delivery Run</h2>
          <p className="text-2xs text-slate-500">Dispatch dispatching, turn-by-turn shop navigation, delivery confirmation & payment collection</p>
        </div>
        <div className="px-3 py-1 bg-amber-50 border border-amber-200 rounded text-2xs font-semibold text-amber-800">
          Admin Delivery Dispatch Mode Active
        </div>
      </div>

      <Table columns={columns} data={deliveries} loading={loading} emptyMessage="No active deliveries scheduled for today." />

      {/* Record Payment Modal */}
      {selectedDelivery && (
        <Modal
          isOpen={!!selectedDelivery}
          onClose={() => setSelectedDelivery(null)}
          title={`Record Payment for Order #${selectedDelivery.id}`}
        >
          <div className="space-y-3">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded text-xs space-y-1">
              <div className="font-bold text-slate-800">{selectedDelivery.customerName}</div>
              <div className="flex justify-between text-slate-600">
                <span>Order Total:</span>
                <span>₹{selectedDelivery.grandTotal?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Already Paid:</span>
                <span className="text-emerald-700 font-semibold">₹{selectedDelivery.paidAmount?.toLocaleString()}</span>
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
              label="Payment Method"
              value={payMethod}
              onChange={(e) => setPayMethod(e.target.value)}
              options={['Cash', 'UPI', 'Bank Transfer', 'Cheque', 'Other']}
            />

            <Input
              label="Reference / Receipt No"
              value={payRef}
              onChange={(e) => setPayRef(e.target.value)}
            />

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200">
              <Button variant="outline" onClick={() => setSelectedDelivery(null)}>
                Cancel
              </Button>
              <Button variant="success" loading={recordingPay} onClick={handleRecordPayment}>
                Record Payment
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default DeliveryManagement;
