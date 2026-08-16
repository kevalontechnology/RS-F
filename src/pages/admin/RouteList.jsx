import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { routeService } from '../../services/route.service';
import { salesmanService } from '../../services/salesman.service';
import { useToast } from '../../context/ToastContext';
import { useNavigate } from 'react-router-dom';
import Table from '../../components/common/Table';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';
import Select from '../../components/common/Select';
import { Plus, Eye, MapPin } from 'lucide-react';

const RouteList = () => {
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [routes, setRoutes] = useState([]);
  const [salesmen, setSalesmen] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const fetchRoutes = () => {
    setLoading(true);
    routeService.getAll().then(res => setRoutes(res.data || [])).finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchRoutes();
    salesmanService.getAll().then(res => setSalesmen(res.data || []));
  }, []);

  const onSubmitAdd = async (data) => {
    setSubmitting(true);
    try {
      const sm = salesmen.find(s => s.id === data.salesmanId);
      await routeService.create({
        ...data,
        salesmanName: sm ? sm.name : 'Unassigned'
      });
      showToast('New route added successfully', 'success');
      setIsAddOpen(false);
      reset();
      fetchRoutes();
    } catch (err) {
      showToast(err.message || 'Failed to add route', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const columns = [
    { header: 'Route ID', accessor: 'id', cell: (r) => <span className="font-mono font-bold text-slate-800">{r.id}</span> },
    { header: 'Route Name', accessor: 'name', cell: (r) => <span className="font-bold text-brand-700">{r.name}</span> },
    { header: 'Area / Zone', accessor: 'area' },
    { header: 'Assigned Salesman', accessor: 'salesmanName' },
    { header: 'Total Customers', accessor: 'totalCustomers' },
    { header: 'Total Orders', accessor: 'totalOrders' },
    { header: 'Total Sales (₹)', accessor: 'totalSales', cell: (r) => <span className="font-semibold text-slate-800">₹{r.totalSales?.toLocaleString()}</span> },
    { header: 'Status', accessor: 'status', cell: (r) => <Badge status={r.status} /> },
    {
      header: 'Actions',
      cell: (r) => (
        <Button variant="outline" size="sm" icon={Eye} onClick={() => navigate(`/admin/routes/${r.id}`)}>
          View Route
        </Button>
      )
    }
  ];

  return (
    <div className="space-y-4">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-4 rounded border border-slate-200 shadow-xs">
        <div>
          <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wide">Route Management</h2>
          <p className="text-2xs text-slate-500">Geographic territory beats, assigned field salesmen, and shop coverage</p>
        </div>
        <Button variant="primary" icon={Plus} onClick={() => setIsAddOpen(true)}>
          Add New Route
        </Button>
      </div>

      <Table columns={columns} data={routes} loading={loading} />

      {/* Add Route Modal */}
      <Modal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} title="Create New Delivery Route">
        <form onSubmit={handleSubmit(onSubmitAdd)} className="space-y-3">
          <Input
            label="Route Name"
            placeholder="e.g. SG Highway - Thaltej"
            required
            error={errors.name}
            {...register('name', { required: 'Route name is required' })}
          />
          <Input
            label="Area / Zone"
            placeholder="e.g. West Zone"
            required
            error={errors.area}
            {...register('area', { required: 'Area is required' })}
          />
          <Select
            label="Assign Salesman"
            placeholder="Select salesman..."
            options={salesmen.map(s => ({ label: s.name, value: s.id }))}
            required
            error={errors.salesmanId}
            {...register('salesmanId', { required: 'Salesman is required' })}
          />

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200">
            <Button variant="outline" onClick={() => setIsAddOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" loading={submitting}>
              Create Route
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default RouteList;
