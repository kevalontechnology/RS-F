import React, { useState, useEffect } from 'react';
import { customerService } from '../../services/customer.service';
import { useNavigate } from 'react-router-dom';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import { MapPin, Store, CheckCircle2, Clock, ShoppingBag, DollarSign, Play } from 'lucide-react';

const SalesmanDashboard = () => {
  const navigate = useNavigate();
  const [shops, setShops] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    customerService.getAll({ routeId: 'RT-001' }).then(res => {
      setShops(res.data || []);
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader message="Loading Today's Route Beat..." />;

  const visitedCount = 2;
  const pendingCount = Math.max(0, shops.length - visitedCount);

  return (
    <div className="space-y-3">
      {/* Route Header Banner */}
      <div className="bg-slate-900 text-white p-3 rounded shadow-xs space-y-2">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <div>
            <span className="text-3xs text-emerald-400 font-bold uppercase tracking-wider block">Assigned Route Beat</span>
            <h2 className="text-sm font-bold">Naranpura - Navrangpura</h2>
          </div>
          <span className="bg-emerald-600/30 text-emerald-300 text-3xs font-extrabold px-2 py-0.5 rounded border border-emerald-500/40">
            Route Active
          </span>
        </div>

        {/* Today's Route Stats Grid (Section 12) */}
        <div className="grid grid-cols-3 gap-2 pt-1 text-center text-xs">
          <div className="bg-slate-800 p-2 rounded">
            <span className="text-3xs text-slate-400 block">Total Shops</span>
            <span className="font-extrabold text-white text-sm">{shops.length}</span>
          </div>
          <div className="bg-slate-800 p-2 rounded">
            <span className="text-3xs text-emerald-400 block">Visited</span>
            <span className="font-extrabold text-emerald-400 text-sm">{visitedCount}</span>
          </div>
          <div className="bg-slate-800 p-2 rounded">
            <span className="text-3xs text-amber-400 block">Pending</span>
            <span className="font-extrabold text-amber-400 text-sm">{pendingCount}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-center text-xs pt-1 border-t border-slate-800">
          <div>
            <span className="text-3xs text-slate-400">Today's Orders: </span>
            <strong className="text-white">12 Orders (₹48,500)</strong>
          </div>
          <div>
            <span className="text-3xs text-slate-400">Collections: </span>
            <strong className="text-emerald-400">₹42,000 Cash</strong>
          </div>
        </div>
      </div>

      {/* Customer Shop Beat Queue List (Section 12) */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-bold text-slate-800 uppercase px-1">
          <span>Route Shops Queue ({shops.length})</span>
          <span className="text-3xs text-slate-500">Ordered sequence</span>
        </div>

        {shops.map((shop, idx) => {
          const isVisited = idx < visitedCount;
          return (
            <div
              key={shop.id}
              className={`p-3 bg-white border rounded shadow-xs space-y-2 ${
                isVisited ? 'border-emerald-300 bg-emerald-50/20' : 'border-slate-300'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full bg-slate-800 text-white font-bold text-3xs flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <h3 className="font-bold text-slate-900 text-xs">{shop.shopName}</h3>
                  </div>
                  <div className="text-3xs text-slate-500 mt-0.5">Owner: {shop.ownerName} • {shop.mobile}</div>
                  <div className="text-3xs text-slate-500">{shop.area}</div>
                </div>

                <div className="text-right">
                  <span className="text-3xs text-slate-500 block">Outstanding</span>
                  <span className={`font-bold text-xs ${shop.outstanding > 0 ? 'text-rose-700' : 'text-emerald-700'}`}>
                    ₹{shop.outstanding?.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <span className="text-3xs text-slate-400">
                  {isVisited ? '✓ Visited Today' : 'Pending Visit'}
                </span>

                <Button
                  variant={isVisited ? 'outline' : 'success'}
                  size="sm"
                  icon={Play}
                  onClick={() => navigate(`/salesman/visit/${shop.id}`)}
                >
                  {isVisited ? 'View Visit' : 'Start Visit'}
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SalesmanDashboard;
