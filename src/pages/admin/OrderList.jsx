import React, { useState, useEffect } from 'react';
import { orderService } from '../../services/order.service';
import { routeService } from '../../services/route.service';
import { salesmanService } from '../../services/salesman.service';
import { ORDER_STATUS, ALLOWED_TRANSITIONS } from '../../constants/orderStatus';
import { useToast } from '../../context/ToastContext';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Table from '../../components/common/Table';
import Pagination from '../../components/common/Pagination';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import Select from '../../components/common/Select';
import { Plus, Search, Eye, Filter, ArrowRight } from 'lucide-react';

const OrderList = () => {
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [orders, setOrders] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [salesmen, setSalesmen] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [statusFilter, setStatusFilter] = useState('');
  const [paymentFilter, setPaymentFilter] = useState('');
  const [salesmanFilter, setSalesmanFilter] = useState('');
  const [page, setPage] = useState(1);

  // Status Change Modal
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [targetStatus, setTargetStatus] = useState('');
  const [statusNote, setStatusNote] = useState('');
  const [updating, setUpdating] = useState(false);

  const fetchOrders = () => {
    setLoading(true);
    orderService.getAll({
      search,
      orderStatus: statusFilter,
      paymentStatus: paymentFilter,
      salesmanId: salesmanFilter
    }).then(res => {
      setOrders(res.data || []);
    }).finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchOrders();
    routeService.getAll().then(res => setRoutes(res.data || []));
    salesmanService.getAll().then(res => setSalesmen(res.data || []));
  }, [search, statusFilter, paymentFilter, salesmanFilter]);

  const handleOpenStatusModal = (order) => {
    setSelectedOrder(order);
    const allowed = ALLOWED_TRANSITIONS[order.orderStatus] || [];
    setTargetStatus(allowed[0] || '');
    setStatusNote('');
  };

  const handleUpdateStatus = async () => {
    if (!selectedOrder || !targetStatus) return;
    setUpdating(true);
    try {
      await orderService.updateStatus(selectedOrder.id, targetStatus, statusNote);
      showToast(`Order #${selectedOrder.id} status updated to ${targetStatus}`, 'success');
      setSelectedOrder(null);
      fetchOrders();
    } catch (err) {
      showToast(err.message || 'Status transition failed', 'error');
    } finally {
      setUpdating(false);
    }
  };

  const columns = [
    { header: 'Order ID', accessor: 'id', cell: (r) => <span className="font-mono font-bold text-brand-700">{r.id}</span> },
    { header: 'Customer', accessor: 'customerName', cell: (r) => <span className="font-bold text-slate-800">{r.customerName}</span> },
    { header: 'Salesman', accessor: 'salesmanName' },
    { header: 'Route', accessor: 'routeName' },
    { header: 'Grand Total', accessor: 'grandTotal', cell: (r) => <span className="font-bold text-slate-900">₹{r.grandTotal?.toLocaleString()}</span> },
    { header: 'Payment', accessor: 'paymentStatus', cell: (r) => <Badge status={r.paymentStatus} /> },
    { header: 'Order Status', accessor: 'orderStatus', cell: (r) => <Badge status={r.orderStatus} /> },
    { header: 'Delivery', accessor: 'deliveryStatus', cell: (r) => <span className="text-2xs font-semibold text-slate-600">{r.deliveryStatus}</span> },
    { header: 'Date', accessor: 'date' },
    {
      header: 'Actions',
      cell: (r) => (
        <div className="flex items-center gap-1.5">
          <Button variant="outline" size="sm" icon={Eye} onClick={() => navigate(`/admin/orders/${r.id}`)}>
            View
          </Button>
          {(ALLOWED_TRANSITIONS[r.orderStatus]?.length > 0) && (
            <Button variant="secondary" size="sm" icon={ArrowRight} onClick={() => handleOpenStatusModal(r)}>
              Update Status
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
          <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wide">Order Management Center</h2>
          <p className="text-2xs text-slate-500">Sales order processing, state machine transitions, pricing and dispatch status</p>
        </div>
      </div>

      {/* Filters Grid (Section 9) */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-white p-3 rounded border border-slate-200">
        <div className="relative sm:col-span-1">
          <Search className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search order ID or customer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="erp-input pl-8"
          />
        </div>
        <Select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          placeholder="Filter Order Status (All)"
          options={Object.keys(ORDER_STATUS).map(k => ({ label: ORDER_STATUS[k], value: ORDER_STATUS[k] }))}
        />
        <Select
          value={paymentFilter}
          onChange={(e) => setPaymentFilter(e.target.value)}
          placeholder="Filter Payment Status (All)"
          options={[
            { label: 'UNPAID', value: 'UNPAID' },
            { label: 'PARTIAL', value: 'PARTIAL' },
            { label: 'PAID', value: 'PAID' }
          ]}
        />
        <Select
          value={salesmanFilter}
          onChange={(e) => setSalesmanFilter(e.target.value)}
          placeholder="Filter Salesman (All)"
          options={salesmen.map(s => ({ label: s.name, value: s.id }))}
        />
      </div>

      {/* Orders Table */}
      <Table columns={columns} data={orders} loading={loading} />
      <Pagination currentPage={page} totalItems={orders.length} pageSize={10} onPageChange={setPage} />

      {/* Strict Backend Rules Status Transition Modal (Section 10) */}
      {selectedOrder && (
        <Modal
          isOpen={!!selectedOrder}
          onClose={() => setSelectedOrder(null)}
          title={`Update Status: Order #${selectedOrder.id}`}
        >
          <div className="space-y-4">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-500">Current Status:</span>
                <Badge status={selectedOrder.orderStatus} />
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Customer Shop:</span>
                <span className="font-bold text-slate-800">{selectedOrder.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Grand Total:</span>
                <span className="font-bold text-slate-900">₹{selectedOrder.grandTotal?.toLocaleString()}</span>
              </div>
            </div>

            <Select
              label="Select Next Valid Status (Strict Transition Enforced)"
              value={targetStatus}
              onChange={(e) => setTargetStatus(e.target.value)}
              options={(ALLOWED_TRANSITIONS[selectedOrder.orderStatus] || []).map(st => ({ label: st, value: st }))}
            />

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Status Note / Audit Reason</label>
              <textarea
                value={statusNote}
                onChange={(e) => setStatusNote(e.target.value)}
                placeholder="State transition remark..."
                rows={2}
                className="erp-input w-full"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200">
              <Button variant="outline" onClick={() => setSelectedOrder(null)}>
                Cancel
              </Button>
              <Button variant="primary" loading={updating} onClick={handleUpdateStatus}>
                Update Order Status
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default OrderList;
