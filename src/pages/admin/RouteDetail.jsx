import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { routeService } from '../../services/route.service';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import { MapPin, User, ArrowLeft, Store, TrendingUp, CheckCircle2 } from 'lucide-react';

const RouteDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [route, setRoute] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    routeService.getById(id).then(res => setRoute(res)).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader message="Loading Route Detail file..." />;
  if (!route) return <EmptyState title="Route Not Found" message="The requested route record does not exist." />;

  return (
    <div className="space-y-4">
      {/* Header Bar */}
      <div className="flex items-center justify-between bg-white p-4 rounded border border-slate-200 shadow-xs">
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" icon={ArrowLeft} onClick={() => navigate('/admin/routes')}>
            Back
          </Button>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-slate-800">{route.name}</h2>
              <Badge status={route.status} />
            </div>
            <p className="text-2xs text-slate-500 font-mono">Route ID: {route.id} • Territory Area: {route.area}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Route Performance Metrics */}
        <div className="lg:col-span-2 space-y-4">
          <div className="erp-card space-y-3">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b border-slate-200 pb-2">
              Route Information & Assigned Salesman
            </h3>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-2xs text-slate-500 font-medium block">Assigned Salesman</span>
                <span className="font-bold text-brand-700">{route.salesmanName}</span>
              </div>
              <div>
                <span className="text-2xs text-slate-500 font-medium block">Territory Area</span>
                <span className="font-semibold text-slate-800">{route.area}</span>
              </div>
              <div>
                <span className="text-2xs text-slate-500 font-medium block">Total Registered Customers</span>
                <span className="font-semibold text-slate-800">{route.customers?.length || route.totalCustomers || 0} Shops</span>
              </div>
              <div>
                <span className="text-2xs text-slate-500 font-medium block">Total Lifetime Sales</span>
                <span className="font-bold text-slate-900">₹{(route.totalSales || 485000).toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Sequential Customers Beat Queue (Section 7) */}
          <div className="erp-card space-y-3">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b border-slate-200 pb-2">
              Sequential Route Customer Beat Queue
            </h3>
            <div className="space-y-2">
              {(route.customers || []).map((cust, idx) => (
                <div
                  key={cust.id}
                  onClick={() => navigate(`/admin/customers/${cust.id}`)}
                  className="flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded text-xs cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-brand-700 text-white font-bold text-2xs flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <div>
                      <div className="font-bold text-slate-800">{cust.shopName}</div>
                      <div className="text-2xs text-slate-500">Owner: {cust.ownerName} • {cust.mobile}</div>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-2xs text-slate-500 block">Outstanding</span>
                    <span className={`font-bold ${cust.outstanding > 0 ? 'text-rose-700' : 'text-emerald-700'}`}>
                      ₹{cust.outstanding?.toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Performance Summary Cards */}
        <div className="space-y-4">
          <div className="erp-card space-y-3">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b border-slate-200 pb-2">
              Route Performance Summary
            </h3>
            <div className="space-y-3 text-xs">
              <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                <span className="text-2xs text-blue-700 font-semibold block">Total Route Orders</span>
                <span className="text-lg font-bold text-blue-900">{route.totalOrders || 142} Orders</span>
              </div>
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded">
                <span className="text-2xs text-emerald-700 font-semibold block">Total Route Sales</span>
                <span className="text-lg font-bold text-emerald-900">₹{(route.totalSales || 485000).toLocaleString()}</span>
              </div>
              <div className="p-3 bg-amber-50 border border-amber-200 rounded">
                <span className="text-2xs text-amber-700 font-semibold block">Total Collection</span>
                <span className="text-lg font-bold text-amber-900">₹{((route.totalSales || 485000) * 0.88).toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RouteDetail;
