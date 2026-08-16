import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { salesmanService } from '../../services/salesman.service';
import { routeService } from '../../services/route.service';
import { useToast } from '../../context/ToastContext';
import Table from '../../components/common/Table';
import Pagination from '../../components/common/Pagination';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';
import Select from '../../components/common/Select';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { Plus, Search, Edit3, Power, Route as RouteIcon } from 'lucide-react';

const SalesmenList = () => {
  const { showToast } = useToast();
  const [salesmen, setSalesmen] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);

  // Modals state
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingSalesman, setEditingSalesman] = useState(null);
  const [deactivatingId, setDeactivatingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm();

  const fetchSalesmen = () => {
    setLoading(true);
    salesmanService.getAll({ search, status: statusFilter }).then(res => {
      setSalesmen(res.data || []);
    }).finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchSalesmen();
    routeService.getAll().then(res => setRoutes(res.data || []));
  }, [search, statusFilter]);

  const handleOpenAdd = () => {
    setEditingSalesman(null);
    reset({ name: '', employeeId: '', mobile: '', routeId: '', status: 'Active' });
    setIsAddOpen(true);
  };

  const handleOpenEdit = (sm) => {
    setEditingSalesman(sm);
    setValue('name', sm.name);
    setValue('employeeId', sm.employeeId);
    setValue('mobile', sm.mobile);
    setValue('routeId', sm.routeId);
    setValue('status', sm.status);
    setIsAddOpen(true);
  };

  const onSubmitForm = async (data) => {
    setSubmitting(true);
    try {
      const selectedRoute = routes.find(r => r.id === data.routeId);
      const payload = {
        ...data,
        routeName: selectedRoute ? selectedRoute.name : 'Unassigned'
      };

      if (editingSalesman) {
        await salesmanService.update(editingSalesman.id, payload);
        showToast('Salesman profile updated successfully', 'success');
      } else {
        await salesmanService.create(payload);
        showToast('New salesman registered successfully', 'success');
      }
      setIsAddOpen(false);
      fetchSalesmen();
    } catch (err) {
      showToast(err.message || 'Operation failed', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleStatus = async () => {
    if (!deactivatingId) return;
    const sm = salesmen.find(s => s.id === deactivatingId);
    try {
      await salesmanService.toggleStatus(deactivatingId, sm.status);
      showToast(`Salesman ${sm.name} status toggled`, 'success');
      setDeactivatingId(null);
      fetchSalesmen();
    } catch (err) {
      showToast(err.message || 'Status toggle failed', 'error');
    }
  };

  const columns = [
    { header: 'Emp ID', accessor: 'employeeId', cell: (r) => <span className="font-mono font-bold text-slate-800">{r.employeeId}</span> },
    { header: 'Name', accessor: 'name', cell: (r) => <span className="font-semibold text-slate-800">{r.name}</span> },
    { header: 'Mobile', accessor: 'mobile' },
    { header: 'Assigned Route', accessor: 'routeName', cell: (r) => <span className="text-brand-700 font-medium">{r.routeName}</span> },
    { header: 'Orders', accessor: 'totalOrders' },
    { header: 'Sales Amount', accessor: 'totalSales', cell: (r) => <span className="font-semibold text-slate-800">₹{r.totalSales?.toLocaleString()}</span> },
    { header: 'Collection', accessor: 'totalCollection', cell: (r) => <span className="text-emerald-700 font-semibold">₹{r.totalCollection?.toLocaleString()}</span> },
    { header: 'Status', accessor: 'status', cell: (r) => <Badge status={r.status} /> },
    {
      header: 'Actions',
      cell: (r) => (
        <div className="flex items-center gap-1.5">
          <Button variant="outline" size="sm" icon={Edit3} onClick={() => handleOpenEdit(r)} title="Edit Profile" />
          <Button
            variant={r.status === 'Active' ? 'danger' : 'success'}
            size="sm"
            icon={Power}
            onClick={() => setDeactivatingId(r.id)}
            title={r.status === 'Active' ? 'Deactivate' : 'Activate'}
          />
        </div>
      )
    }
  ];

  return (
    <div className="space-y-4">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-4 rounded border border-slate-200 shadow-xs">
        <div>
          <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wide">Salesman Directory</h2>
          <p className="text-2xs text-slate-500">Manage field staff, mobile numbers, routes and sales performance</p>
        </div>
        <Button variant="primary" icon={Plus} onClick={handleOpenAdd}>
          Add Salesman
        </Button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3 bg-white p-3 rounded border border-slate-200">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by Employee ID, Name, or Mobile..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="erp-input pl-8"
          />
        </div>
        <div className="w-full sm:w-48">
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            placeholder="Filter Status (All)"
            options={[
              { label: 'Active Staff', value: 'Active' },
              { label: 'Inactive Staff', value: 'Inactive' }
            ]}
          />
        </div>
      </div>

      {/* Data Table */}
      <Table columns={columns} data={salesmen} loading={loading} />
      <Pagination currentPage={page} totalItems={salesmen.length} pageSize={10} onPageChange={setPage} />

      {/* Add / Edit Salesman Modal */}
      <Modal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        title={editingSalesman ? "Edit Salesman Profile" : "Register New Salesman"}
      >
        <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-3">
          <Input
            label="Full Name"
            placeholder="e.g. Rajesh Kumar"
            required
            error={errors.name}
            {...register('name', { required: 'Name is required' })}
          />
          <Input
            label="Employee ID"
            placeholder="e.g. EMP-105"
            required
            error={errors.employeeId}
            {...register('employeeId', { required: 'Employee ID is required' })}
          />
          <Input
            label="Mobile Number"
            placeholder="e.g. +91 98765 43210"
            required
            error={errors.mobile}
            {...register('mobile', { required: 'Mobile is required' })}
          />
          <Select
            label="Assign Route"
            placeholder="Select route..."
            options={routes.map(r => ({ label: `${r.name} (${r.area})`, value: r.id }))}
            {...register('routeId')}
          />
          <Select
            label="Account Status"
            options={[
              { label: 'Active', value: 'Active' },
              { label: 'Inactive', value: 'Inactive' }
            ]}
            {...register('status')}
          />

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200">
            <Button variant="outline" onClick={() => setIsAddOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" loading={submitting}>
              {editingSalesman ? "Save Changes" : "Register Salesman"}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Confirmation Dialog */}
      <ConfirmDialog
        isOpen={!!deactivatingId}
        onClose={() => setDeactivatingId(null)}
        onConfirm={handleToggleStatus}
        title="Toggle Salesman Status"
        message="Are you sure you want to change this salesman's status?"
        confirmVariant="warning"
      />
    </div>
  );
};

export default SalesmenList;
