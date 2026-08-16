import React, { useState, useEffect } from 'react';
import { paymentService } from '../../services/payment.service';
import { customerService } from '../../services/customer.service';
import { useToast } from '../../context/ToastContext';
import Table from '../../components/common/Table';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';
import Select from '../../components/common/Select';
import { Plus, CreditCard, DollarSign } from 'lucide-react';

const PaymentList = () => {
  const { showToast } = useToast();
  const [payments, setPayments] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isCollectOpen, setIsCollectOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [selectedCustId, setSelectedCustId] = useState('');
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('UPI');
  const [refNo, setRefNo] = useState('');

  const fetchPayments = () => {
    setLoading(true);
    paymentService.getAll().then(res => setPayments(res.data || [])).finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchPayments();
    customerService.getAll().then(res => setCustomers(res.data || []));
  }, []);

  const handleRecordPayment = async (e) => {
    e.preventDefault();
    if (!selectedCustId || !amount) return;
    setSubmitting(true);
    try {
      const customer = customers.find(c => c.id === selectedCustId);
      await paymentService.recordPayment({
        customerId: selectedCustId,
        customerName: customer ? customer.shopName : 'Customer',
        amount: Number(amount),
        method,
        referenceNo: refNo || `REF-${Date.now().toString().slice(-6)}`
      });
      showToast('Payment recorded and posted to customer ledger', 'success');
      setIsCollectOpen(false);
      setAmount('');
      setRefNo('');
      fetchPayments();
    } catch (err) {
      showToast(err.message || 'Payment recording failed', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const columns = [
    { header: 'Receipt No', accessor: 'id', cell: (r) => <span className="font-mono font-bold text-brand-700">{r.id}</span> },
    { header: 'Order ID', accessor: 'orderId', cell: (r) => <span className="font-mono text-2xs">{r.orderId}</span> },
    { header: 'Customer Shop', accessor: 'customerName', cell: (r) => <span className="font-bold text-slate-800">{r.customerName}</span> },
    { header: 'Collected Amount', accessor: 'amount', cell: (r) => <span className="font-extrabold text-emerald-700">₹{r.amount?.toLocaleString()}</span> },
    { header: 'Payment Method', accessor: 'method', cell: (r) => <span className="font-semibold text-slate-800">{r.method}</span> },
    { header: 'Reference / Ref No', accessor: 'referenceNo', cell: (r) => <span className="font-mono text-2xs text-slate-600">{r.referenceNo}</span> },
    { header: 'Date & Time', accessor: 'date' },
    { header: 'Status', accessor: 'status', cell: (r) => <Badge status="Active" /> }
  ];

  return (
    <div className="space-y-4">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-4 rounded border border-slate-200 shadow-xs">
        <div>
          <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wide">Payment Receipt Journal</h2>
          <p className="text-2xs text-slate-500">Recorded collections, cash receipts, UPI transfers, cheques and bank deposits</p>
        </div>
        <Button variant="primary" icon={Plus} onClick={() => setIsCollectOpen(true)}>
          Record Payment Receipt
        </Button>
      </div>

      <Table columns={columns} data={payments} loading={loading} />

      {/* Collect Payment Modal */}
      <Modal isOpen={isCollectOpen} onClose={() => setIsCollectOpen(false)} title="Record Direct Payment Receipt">
        <form onSubmit={handleRecordPayment} className="space-y-3">
          <Select
            label="Select Customer Shop"
            placeholder="Choose shop..."
            value={selectedCustId}
            onChange={(e) => setSelectedCustId(e.target.value)}
            options={customers.map(c => ({ label: `${c.shopName} (Outstanding: ₹${c.outstanding})`, value: c.id }))}
            required
          />

          <Input
            label="Receipt Amount (₹)"
            type="number"
            placeholder="e.g. 5000"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />

          <Select
            label="Payment Mode"
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            options={['Cash', 'UPI', 'Bank Transfer', 'Cheque', 'Other']}
          />

          <Input
            label="Reference / Cheque / UTR Number"
            placeholder="e.g. UPI99881122 or CHQ-4455"
            value={refNo}
            onChange={(e) => setRefNo(e.target.value)}
          />

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200">
            <Button variant="outline" onClick={() => setIsCollectOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" loading={submitting}>
              Post Payment
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default PaymentList;
