import React, { useState, useEffect } from 'react';
import { customerService } from '../../services/customer.service';
import { routeService } from '../../services/route.service';
import { useNavigate } from 'react-router-dom';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import {
  MapPin,
  Store,
  CheckCircle2,
  Clock,
  ShoppingBag,
  DollarSign,
  Play,
  Phone,
  Filter,
  Search,
  ChevronRight
} from 'lucide-react';

const SalesmanDashboard = () => {
  const navigate = useNavigate();
  const [shops, setShops] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [selectedRouteId, setSelectedRouteId] = useState('RT-001');
  const [filterMode, setFilterMode] = useState('ALL'); // ALL, PENDING, VISITED, OUTSTANDING
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      customerService.getAll({ routeId: selectedRouteId }),
      routeService.getAll()
    ]).then(([custRes, routeRes]) => {
      setShops(custRes.data || []);
      setRoutes(routeRes.data || []);
    }).finally(() => setLoading(false));
  }, [selectedRouteId]);

  if (loading) return <Loader message="Loading Today's Route Beat..." />;

  const visitedCount = 2; // Visited shops count
  const pendingCount = Math.max(0, shops.length - visitedCount);
  const totalOrdersCount = 12;
  const todaySalesAmount = 48500;
  const todayCollectionAmount = 42000;

  // Filtered shop list based on tab
  const filteredShops = shops.filter((shop, idx) => {
    const isVisited = idx < visitedCount;
    const matchesSearch = shop.shopName.toLowerCase().includes(search.toLowerCase()) ||
                          shop.ownerName.toLowerCase().includes(search.toLowerCase()) ||
                          shop.area.toLowerCase().includes(search.toLowerCase());
    if (!matchesSearch) return false;

    if (filterMode === 'PENDING') return !isVisited;
    if (filterMode === 'VISITED') return isVisited;
    if (filterMode === 'OUTSTANDING') return shop.outstanding > 0;
    return true;
  });

  return (
    <div className="space-y-3">
      {/* Route Selector Header Card */}
      <div className="bg-slate-900 text-white p-3.5 rounded-lg shadow-md space-y-3">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <div>
            <span className="text-3xs text-emerald-400 font-extrabold uppercase tracking-wider block">Today's Assigned Route Beat</span>
            <select
              value={selectedRouteId}
              onChange={(e) => setSelectedRouteId(e.target.value)}
              className="bg-slate-800 text-white font-bold text-xs rounded border border-slate-700 px-2 py-1 focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer mt-0.5"
            >
              {routes.map(r => (
                <option key={r.id} value={r.id}>{r.name} ({r.area})</option>
              ))}
            </select>
          </div>
          <span className="bg-emerald-500/20 text-emerald-300 text-3xs font-extrabold px-2 py-1 rounded border border-emerald-500/40">
            Route Active
          </span>
        </div>

        {/* Section 12 Required KPI Summary Grid */}
        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="bg-slate-800/80 p-2 rounded border border-slate-700/50">
            <span className="text-3xs text-slate-400 block font-semibold">Total Shops</span>
            <span className="font-extrabold text-white text-sm mt-0.5 block">{shops.length}</span>
          </div>
          <div className="bg-slate-800/80 p-2 rounded border border-slate-700/50">
            <span className="text-3xs text-emerald-400 block font-semibold">Visited</span>
            <span className="font-extrabold text-emerald-400 text-sm mt-0.5 block">{visitedCount}</span>
          </div>
          <div className="bg-slate-800/80 p-2 rounded border border-slate-700/50">
            <span className="text-3xs text-amber-400 block font-semibold">Pending</span>
            <span className="font-extrabold text-amber-400 text-sm mt-0.5 block">{pendingCount}</span>
          </div>
        </div>

        {/* Sales & Collection Summary Row */}
        <div className="grid grid-cols-3 gap-1.5 text-center text-2xs pt-2 border-t border-slate-800">
          <div>
            <span className="text-3xs text-slate-400 block">Orders</span>
            <strong className="text-white font-bold">{totalOrdersCount}</strong>
          </div>
          <div>
            <span className="text-3xs text-slate-400 block">Today's Sales</span>
            <strong className="text-brand-300 font-bold">₹{todaySalesAmount.toLocaleString()}</strong>
          </div>
          <div>
            <span className="text-3xs text-slate-400 block">Collection</span>
            <strong className="text-emerald-400 font-bold">₹{todayCollectionAmount.toLocaleString()}</strong>
          </div>
        </div>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="space-y-2">
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search shop name, owner, area..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="erp-input pl-8 py-1.5 bg-white text-xs"
          />
        </div>

        <div className="grid grid-cols-4 gap-1 bg-slate-200 p-1 rounded text-3xs font-bold text-slate-700 text-center">
          <button
            onClick={() => setFilterMode('ALL')}
            className={`py-1 rounded transition-colors ${filterMode === 'ALL' ? 'bg-white text-slate-900 shadow-xs font-extrabold' : ''}`}
          >
            All ({shops.length})
          </button>
          <button
            onClick={() => setFilterMode('PENDING')}
            className={`py-1 rounded transition-colors ${filterMode === 'PENDING' ? 'bg-amber-500 text-white font-extrabold' : ''}`}
          >
            Pending ({pendingCount})
          </button>
          <button
            onClick={() => setFilterMode('VISITED')}
            className={`py-1 rounded transition-colors ${filterMode === 'VISITED' ? 'bg-emerald-600 text-white font-extrabold' : ''}`}
          >
            Visited ({visitedCount})
          </button>
          <button
            onClick={() => setFilterMode('OUTSTANDING')}
            className={`py-1 rounded transition-colors ${filterMode === 'OUTSTANDING' ? 'bg-rose-600 text-white font-extrabold' : ''}`}
          >
            Due Debt
          </button>
        </div>
      </div>

      {/* Section 12 Customer List Queue */}
      <div className="space-y-2">
        {filteredShops.map((shop, idx) => {
          const originalIndex = shops.findIndex(s => s.id === shop.id);
          const isVisited = originalIndex < visitedCount;

          return (
            <div
              key={shop.id}
              className={`p-3 bg-white border rounded-lg shadow-xs space-y-2.5 transition-all ${
                isVisited ? 'border-emerald-300 bg-emerald-50/20' : 'border-slate-300'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-2.5">
                  <span className={`w-6 h-6 rounded-full font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5 ${
                    isVisited ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-white'
                  }`}>
                    {originalIndex + 1}
                  </span>
                  <div>
                    <h3 className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                      <span>{shop.shopName}</span>
                      {isVisited && (
                        <span className="bg-emerald-100 text-emerald-800 text-3xs font-extrabold px-1.5 py-0.2 rounded border border-emerald-300">
                          VISITED
                        </span>
                      )}
                    </h3>
                    <div className="text-3xs text-slate-600 font-medium mt-0.5">Owner: {shop.ownerName}</div>
                    <div className="text-3xs text-slate-500 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                      <span>{shop.area}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-3xs text-slate-500 font-semibold block">Outstanding</span>
                  <span className={`font-extrabold text-xs ${shop.outstanding > 0 ? 'text-rose-700 font-mono' : 'text-emerald-700 font-mono'}`}>
                    ₹{shop.outstanding?.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Action Buttons Row */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-2xs">
                <a
                  href={`tel:${shop.mobile}`}
                  className="inline-flex items-center gap-1 text-slate-600 hover:text-brand-700 text-3xs font-semibold bg-slate-100 px-2 py-1 rounded border border-slate-200"
                >
                  <Phone className="w-3 h-3 text-brand-600" />
                  <span>Call {shop.mobile}</span>
                </a>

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
