import React from 'react';
import { BarChart3, TrendingUp, DollarSign, Calendar, Download } from 'lucide-react';
import Button from '../../components/common/Button';

const Reports = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between bg-white p-4 rounded border border-slate-200 shadow-xs">
        <div>
          <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wide">Business & Financial Analytics Reports</h2>
          <p className="text-2xs text-slate-500">Sales performance, salesman target achievement, route revenue breakdown</p>
        </div>
        <Button variant="outline" size="sm" icon={Download} onClick={() => alert('Report Export Generated')}>
          Export Report CSV
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="erp-card space-y-2">
          <h3 className="text-xs font-bold text-slate-800 uppercase">Salesman Target Achievement</h3>
          <p className="text-2xs text-slate-500">Field staff performance breakdown against monthly revenue targets.</p>
          <div className="pt-2 text-2xs font-semibold text-brand-700">Rajesh Kumar: 94% Target Achieved</div>
        </div>
        <div className="erp-card space-y-2">
          <h3 className="text-xs font-bold text-slate-800 uppercase">Route Wise Profitability</h3>
          <p className="text-2xs text-slate-500">Revenue per route beat and cost efficiency ratio.</p>
          <div className="pt-2 text-2xs font-semibold text-emerald-700">Naranpura: Highest Margin Route</div>
        </div>
        <div className="erp-card space-y-2">
          <h3 className="text-xs font-bold text-slate-800 uppercase">Outstanding Aging Report</h3>
          <p className="text-2xs text-slate-500">Customer debts categorized by 30-day, 60-day, and 90-day overdue.</p>
          <div className="pt-2 text-2xs font-semibold text-rose-700">₹45,000 Total Overdue &gt; 30 Days</div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
