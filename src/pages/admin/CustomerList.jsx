import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { customerService } from '../../services/customer.service';
import { routeService } from '../../services/route.service';
import { salesmanService } from '../../services/salesman.service';
import { useToast } from '../../context/ToastContext';
import { useNavigate } from 'react-router-dom';
import Table from '../../components/common/Table';
import Pagination from '../../components/common/Pagination';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';
import Select from '../../components/common/Select';
import { Plus, Search, Eye, Store, MapPin } from 'lucide-react';

const CustomerList = () => {
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [customers, setCustomers] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [salesmen, setSalesmen] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [routeFilter, setRouteFilter] = useState('');
  const [page, setPage] = useState(1);

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const fetchCustomers = () => {
    setLoading(true);
    customerService.getAll({ search, routeId: routeFilter }).then(res => {
      setCustomers(res.data || []);
    }).finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchCustomers();
    routeService.getAll().then(res => setRoutes(res.data || []));
    salesmanService.getAll().then(res => setSalesmen(res.data || []));
  }, [search, routeFilter]);

  const onSubmitAdd = async (data) => {
    setSubmitting(true);
    try {
      const route = routes.find(r => r.id === data.routeId);
      const salesman = salesmen.find(s => s.id === data.salesmanId);
      await customerService.create({
        ...data,
        routeName: route ? route.name : '',
        salesmanName: salesman ? salesman.name : ''
      });
      showToast('New customer registered successfully', 'success');
      setIsAddOpen(false);
      reset();
      fetchCustomers();
    } catch (err) {
      showToast(err.message || 'Customer creation failed', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const columns = [
    {
      header: 'Shop Name',
      accessor: 'shopName',
      cell: (r) => (
        <div>
          <div className="font-bold text-slate-800">{r.shopName}</div>
          <div className="text-3xs text-slate-500 font-mono">{r.id}</div>
        </div>
      )
    },
    { header: 'Owner', accessor: 'ownerName' },
    { header: 'Mobile', accessor: 'mobile' },
    { header: 'Area', accessor: 'area' },
    { header: 'Route', accessor: 'routeName' },
    { header: 'Salesman', accessor: 'salesmanName' },
    {
      header: 'Outstanding Balance',
      accessor: 'outstanding',
      cell: (r) => (
        <span className={`font-bold ${r.outstanding > 0 ? 'text-rose-700' : 'text-emerald-700'}`}>
          ₹{r.outstanding?.toLocaleString()}
        </span>
      )
    },
    { header: 'Status', accessor: 'status', cell: (r) => <Badge status={r.status} /> },
    {
      header: 'Actions',
      cell: (r) => (
        <Button variant="outline" size="sm" icon={Eye} onClick={() => navigate(`/admin/customers/${r.id}`)}>
          View Detail
        </Button>
      )
    }
  ];

  return (
    <div className="space-y-4">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-4 rounded border border-slate-200 shadow-xs">
        <div>
          <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wide">Customer & Shop Directory</h2>
          <p className="text-2xs text-slate-500">Retailers, provision stores, credit limits and outstanding ledgers</p>
        </div>
        <Button variant="primary" icon={Plus} onClick={() => setIsAddOpen(true)}>
          Add Customer
        </Button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3 bg-white p-3 rounded border border-slate-200">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by Shop Name, Owner Name, Mobile or Area..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="erp-input pl-8"
          />
        </div>
        <div className="w-full sm:w-56">
          <Select
            value={routeFilter}
            onChange={(e) => setRouteFilter(e.target.value)}
            placeholder="Filter by Route (All)"
            options={routes.map(r => ({ label: r.name, value: r.id }))}
          />
        </div>
      </div>

      {/* Table */}
      <Table columns={columns} data={customers} loading={loading} />
      <Pagination currentPage={page} totalItems={customers.length} pageSize={10} onPageChange={setPage} />

      {/* Add Customer Modal */}
      <Modal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} title="Register New Customer Shop">
        <form onSubmit={handleSubmit(onSubmitAdd)} className="space-y-3">
          <Input
            label="Shop / Business Name"
            placeholder="e.g. Patel Provision Store"
            required
            error={errors.shopName}
            {...register('shopName', { required: 'Shop name is required' })}
          />
          <Input
            label="Owner Name"
            placeholder="e.g. Ramesh Patel"
            required
            error={errors.ownerName}
            {...register('ownerName', { required: 'Owner name is required' })}
          />
          <Input
            label="Mobile Number"
            placeholder="e.g. +91 98765 43210"
            required
            error={errors.mobile}
            {...register('mobile', { required: 'Mobile is required' })}
          />
          <Input
            label="Area / City Suburb"
            placeholder="e.g. Naranpura"
            required
            error={errors.area}
            {...register('area', { required: 'Area is required' })}
          />
          <Select
            label="Assigned Route"
            placeholder="Select route..."
            options={routes.map(r => ({ label: r.name, value: r.id }))}
            required
            error={errors.routeId}
            {...register('routeId', { required: 'Route selection is required' })}
          />
          <Select
            label="Assigned Salesman"
            placeholder="Select salesman..."
            options={salesmen.map(s => ({ label: s.name, value: s.id }))}
            required
            error={errors.salesmanId}
            {...register('salesmanId', { required: 'Salesman is required' })}
          />
          <Input
            label="Credit Limit (₹)"
            type="number"
            placeholder="e.g. 50000"
            defaultValue="50000"
            {...register('creditLimit')}
          />
          <Input
            label="Shop Address"
            placeholder="Shop address & landmarks..."
            {...register('address')}
          />

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200">
            <Button variant="outline" onClick={() => setIsAddOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" loading={submitting}>
              Create Customer
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default CustomerList;
