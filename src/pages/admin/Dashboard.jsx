import React, { useState, useEffect } from 'react';
import { reportService } from '../../services/report.service';
import { orderService } from '../../services/order.service';
import KPICard from '../../components/common/KPICard';
import Table from '../../components/common/Table';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Clock,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  CreditCard,
  Store,
  Users,
  Eye,
  Plus
} from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([
      reportService.getDashboardStats(),
      orderService.getAll()
    ]).then(([statsRes, ordersRes]) => {
      setStats(statsRes);
      setRecentOrders(ordersRes.data?.slice(0, 5) || []);
    }).finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <Loader message="Loading ERP Dashboard Metrics..." />;
  }

  const columns = [
    { header: 'Order ID', accessor: 'id', cell: (r) => <span className="font-mono font-bold text-brand-700">{r.id}</span> },
    { header: 'Customer', accessor: 'customerName', cell: (r) => <span className="font-semibold text-slate-800">{r.customerName}</span> },
    { header: 'Salesman', accessor: 'salesmanName' },
    { header: 'Route', accessor: 'routeName' },
    { header: 'Amount', accessor: 'grandTotal', cell: (r) => <span className="font-semibold">₹{r.grandTotal?.toLocaleString()}</span> },
    { header: 'Payment', accessor: 'paymentStatus', cell: (r) => <Badge status={r.paymentStatus} /> },
    { header: 'Status', accessor: 'orderStatus', cell: (r) => <Badge status={r.orderStatus} /> },
    { header: 'Date', accessor: 'date' },
    {
      header: 'Action',
      cell: (r) => (
        <Button variant="outline" size="sm" icon={Eye} onClick={() => navigate(`/admin/orders/${r.id}`)}>
          View
        </Button>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner & Quick Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-4 rounded border border-slate-200 shadow-xs">
        <div>
          <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wide">System Executive Overview</h2>
          <p className="text-2xs text-slate-500">Live operational summary of sales, deliveries, and collections</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="primary" size="sm" icon={Plus} onClick={() => navigate('/admin/orders')}>
            New Order Entry
          </Button>
          <Button variant="outline" size="sm" onClick={() => window.location.reload()}>
            Refresh Live Data
          </Button>
        </div>
      </div>

      {/* 8 Compact KPI Cards (Section 4) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <KPICard title="Total Orders" value={stats?.totalOrders || 0} icon={ShoppingBag} color="brand" />
        <KPICard title="Today's Orders" value={stats?.todayOrdersCount || 0} icon={Clock} color="blue" />
        <KPICard title="Today's Sales" value={`₹${(stats?.todaySales || 0).toLocaleString()}`} icon={TrendingUp} color="emerald" />
        <KPICard title="Pending Orders" value={stats?.pendingOrders || 0} icon={AlertCircle} color="amber" />
        <KPICard title="Delivered Orders" value={stats?.deliveredOrders || 0} icon={CheckCircle2} color="emerald" />
        <KPICard title="Pending Payments" value={`₹${(stats?.pendingPayments || 0).toLocaleString()}`} icon={CreditCard} color="rose" />
        <KPICard title="Total Customers" value={stats?.totalCustomers || 0} icon={Store} color="purple" />
        <KPICard title="Total Salesmen" value={stats?.totalSalesmen || 0} icon={Users} color="indigo" />
      </div>

      {/* Visual ERP Charts Grid (Section 4) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Chart 1: Daily Sales Trend */}
        <div className="erp-card space-y-3">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Daily Sales Performance (7 Days)</h3>
            <span className="text-3xs text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-semibold border border-emerald-200">+14% vs last week</span>
          </div>
          <div className="space-y-2 pt-2">
            {[
              { day: 'Mon (10 Aug)', amount: 48000, pct: 60 },
              { day: 'Tue (11 Aug)', amount: 62000, pct: 78 },
              { day: 'Wed (12 Aug)', amount: 55000, pct: 68 },
              { day: 'Thu (13 Aug)', amount: 74000, pct: 92 },
              { day: 'Fri (14 Aug)', amount: 68000, pct: 85 },
              { day: 'Sat (15 Aug)', amount: 80000, pct: 100 },
              { day: 'Sun (16 Aug)', amount: 42260, pct: 52 },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 text-xs">
                <span className="w-24 text-slate-600 font-mono text-2xs">{item.day}</span>
                <div className="flex-1 bg-slate-100 rounded-full h-3 overflow-hidden border border-slate-200">
                  <div className="bg-brand-600 h-full rounded-full transition-all duration-500" style={{ width: `${item.pct}%` }} />
                </div>
                <span className="w-20 text-right font-semibold text-slate-800 text-2xs">₹{item.amount.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Chart 2: Route-wise Sales Distribution */}
        <div className="erp-card space-y-3">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Route-wise Sales Contribution</h3>
            <span className="text-3xs text-slate-500">Active Routes</span>
          </div>
          <div className="space-y-3 pt-2">
            {[
              { route: 'Naranpura - Navrangpura', sales: 485000, pct: 40, color: 'bg-brand-600' },
              { route: 'CG Road - Satellite', sales: 390000, pct: 32, color: 'bg-indigo-600' },
              { route: 'SG Highway - Gota', sales: 310000, pct: 25, color: 'bg-emerald-600' },
              { route: 'Maninagar - Isanpur', sales: 195000, pct: 16, color: 'bg-amber-600' },
            ].map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-2xs font-semibold text-slate-700">
                  <span>{item.route}</span>
                  <span className="font-bold text-slate-900">₹{item.sales.toLocaleString()} ({item.pct}%)</span>
                </div>
                <div className="bg-slate-100 rounded-full h-2.5 overflow-hidden border border-slate-200">
                  <div className={`${item.color} h-full rounded-full`} style={{ width: `${item.pct * 2}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders Section (Section 4) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Recent Orders Activity</h3>
          <Link to="/admin/orders" className="text-2xs font-bold text-brand-700 hover:underline">
            View All Orders →
          </Link>
        </div>
        <Table columns={columns} data={recentOrders} />
      </div>
    </div>
  );
};

export default AdminDashboard;
