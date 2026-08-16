import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { customerService } from '../../services/customer.service';
import { orderService } from '../../services/order.service';
import { paymentService } from '../../services/payment.service';
import { ledgerService } from '../../services/ledger.service';
import Table from '../../components/common/Table';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import {
  Store,
  User,
  Phone,
  MapPin,
  Compass,
  CreditCard,
  AlertCircle,
  FileText,
  ShoppingBag,
  ArrowLeft,
  Calendar
} from 'lucide-react';

const CustomerDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [customer, setCustomer] = useState(null);
  const [orders, setOrders] = useState([]);
  const [payments, setPayments] = useState([]);
  const [ledger, setLedger] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('Overview');

  useEffect(() => {
    setLoading(true);
    Promise.all([
      customerService.getById(id),
      orderService.getAll({ customerId: id }),
      paymentService.getAll(),
      ledgerService.getByCustomer(id)
    ]).then(([custRes, ordersRes, payRes, ledgerRes]) => {
      setCustomer(custRes);
      setOrders(ordersRes.data || []);
      setPayments((payRes.data || []).filter(p => p.customerName === custRes?.shopName));
      setLedger(ledgerRes.data || []);
    }).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader message="Loading Shop Account File..." />;
  if (!customer) return <EmptyState title="Customer Not Found" message="The requested shop account profile does not exist." />;

  const orderColumns = [
    { header: 'Order ID', accessor: 'id', cell: (r) => <span className="font-mono font-bold text-brand-700">{r.id}</span> },
    { header: 'Date', accessor: 'date' },
    { header: 'Amount', accessor: 'grandTotal', cell: (r) => <span className="font-semibold">₹{r.grandTotal?.toLocaleString()}</span> },
    { header: 'Payment', accessor: 'paymentStatus', cell: (r) => <Badge status={r.paymentStatus} /> },
    { header: 'Status', accessor: 'orderStatus', cell: (r) => <Badge status={r.orderStatus} /> },
    {
      header: 'Action',
      cell: (r) => (
        <Button variant="outline" size="sm" onClick={() => navigate(`/admin/orders/${r.id}`)}>
          View
        </Button>
      )
    }
  ];

  const paymentColumns = [
    { header: 'Receipt ID', accessor: 'id', cell: (r) => <span className="font-mono font-bold">{r.id}</span> },
    { header: 'Date', accessor: 'date' },
    { header: 'Amount', accessor: 'amount', cell: (r) => <span className="font-bold text-emerald-700">₹{r.amount?.toLocaleString()}</span> },
    { header: 'Method', accessor: 'method', cell: (r) => <span className="font-semibold">{r.method}</span> },
    { header: 'Reference', accessor: 'referenceNo', cell: (r) => <span className="font-mono text-xs">{r.referenceNo}</span> },
    { header: 'Status', accessor: 'status', cell: (r) => <Badge status="Active" /> }
  ];

  const ledgerColumns = [
    { header: 'Date', accessor: 'date' },
    { header: 'Description', accessor: 'description' },
    { header: 'Debit (₹)', accessor: 'debit', cell: (r) => r.debit > 0 ? <span className="text-rose-700 font-semibold">₹{r.debit.toLocaleString()}</span> : '-' },
    { header: 'Credit (₹)', accessor: 'credit', cell: (r) => r.credit > 0 ? <span className="text-emerald-700 font-semibold">₹{r.credit.toLocaleString()}</span> : '-' },
    { header: 'Running Balance', accessor: 'balance', cell: (r) => <span className="font-bold text-slate-800">₹{r.balance.toLocaleString()}</span> }
  ];

  return (
    <div className="space-y-4">
      {/* Header Bar */}
      <div className="flex items-center justify-between bg-white p-4 rounded border border-slate-200 shadow-xs">
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" icon={ArrowLeft} onClick={() => navigate('/admin/customers')}>
            Back
          </Button>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-slate-800">{customer.shopName}</h2>
              <Badge status={customer.status} />
            </div>
            <p className="text-2xs text-slate-500 font-mono">Customer ID: {customer.id} • Route: {customer.routeName}</p>
          </div>
        </div>

        <div className="text-right">
          <span className="text-3xs font-semibold uppercase tracking-wider text-slate-500 block">Total Outstanding Balance</span>
          <span className={`text-lg font-extrabold ${customer.outstanding > 0 ? 'text-rose-700' : 'text-emerald-700'}`}>
            ₹{customer.outstanding?.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Detail Tab Navigation Bar */}
      <div className="flex items-center gap-1 bg-white border border-slate-200 p-1 rounded text-xs font-semibold text-slate-600">
        {['Overview', 'Orders', 'Payments', 'Ledger', 'Visits'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-1.5 rounded transition-colors ${
              activeTab === tab ? 'bg-brand-700 text-white font-bold' : 'hover:bg-slate-100 text-slate-700'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab 1: Overview */}
      {activeTab === 'Overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 space-y-4">
            <div className="erp-card space-y-3">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b border-slate-200 pb-2">
                Business & Contact Profile
              </h3>
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-2xs text-slate-500 font-medium block">Shop / Business Name</span>
                  <span className="font-semibold text-slate-800">{customer.shopName}</span>
                </div>
                <div>
                  <span className="text-2xs text-slate-500 font-medium block">Owner / Contact Person</span>
                  <span className="font-semibold text-slate-800">{customer.ownerName}</span>
                </div>
                <div>
                  <span className="text-2xs text-slate-500 font-medium block">Mobile Number</span>
                  <span className="font-semibold text-slate-800">{customer.mobile}</span>
                </div>
                <div>
                  <span className="text-2xs text-slate-500 font-medium block">Area / Suburb</span>
                  <span className="font-semibold text-slate-800">{customer.area}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-2xs text-slate-500 font-medium block">Complete Shop Address</span>
                  <span className="font-semibold text-slate-800">{customer.address || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-2xs text-slate-500 font-medium block">GPS Geolocation</span>
                  <span className="font-mono text-2xs text-brand-700">{customer.gps || '23.0225, 72.5714'}</span>
                </div>
                <div>
                  <span className="text-2xs text-slate-500 font-medium block">Last Visit Date</span>
                  <span className="font-semibold text-slate-800">{customer.lastVisitDate || '2026-08-15'}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="erp-card space-y-3">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b border-slate-200 pb-2">
                Route & Credit Control
              </h3>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between border-b border-slate-100 pb-1.5">
                  <span className="text-slate-500">Assigned Route:</span>
                  <span className="font-bold text-slate-800">{customer.routeName}</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-1.5">
                  <span className="text-slate-500">Assigned Salesman:</span>
                  <span className="font-bold text-slate-800">{customer.salesmanName}</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-1.5">
                  <span className="text-slate-500">Sanctioned Credit Limit:</span>
                  <span className="font-bold text-slate-800">₹{customer.creditLimit?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-1.5">
                  <span className="text-slate-500">Current Outstanding:</span>
                  <span className="font-bold text-rose-700">₹{customer.outstanding?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="text-slate-500">Available Credit:</span>
                  <span className="font-bold text-emerald-700">
                    ₹{Math.max(0, (customer.creditLimit || 0) - (customer.outstanding || 0)).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Orders */}
      {activeTab === 'Orders' && (
        <Table columns={orderColumns} data={orders} emptyMessage="No orders found for this customer shop." />
      )}

      {/* Tab 3: Payments */}
      {activeTab === 'Payments' && (
        <Table columns={paymentColumns} data={payments} emptyMessage="No payment receipt records found." />
      )}

      {/* Tab 4: Ledger */}
      {activeTab === 'Ledger' && (
        <Table columns={ledgerColumns} data={ledger} emptyMessage="No ledger statement transactions." />
      )}

      {/* Tab 5: Visits */}
      {activeTab === 'Visits' && (
        <div className="erp-card space-y-3">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b border-slate-200 pb-2">
            Field Visit Logs
          </h3>
          <div className="space-y-2 text-xs">
            {[
              { date: '2026-08-15 11:30 AM', salesman: 'Rajesh Kumar', note: 'Visited shop. Collected ₹5,000 cash for partial payment.' },
              { date: '2026-08-10 10:15 AM', salesman: 'Rajesh Kumar', note: 'Routine route visit. Created Order #ORD-2026-0780.' }
            ].map((v, idx) => (
              <div key={idx} className="p-3 bg-slate-50 rounded border border-slate-200 space-y-1">
                <div className="flex justify-between text-2xs font-semibold">
                  <span className="text-slate-800">{v.salesman}</span>
                  <span className="text-slate-400 font-mono">{v.date}</span>
                </div>
                <p className="text-slate-600 text-2xs">{v.note}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerDetail;
