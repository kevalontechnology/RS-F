import React from 'react';

const KPICard = ({ title, value, icon: Icon, color = "brand", subtext, onClick }) => {
  const colorStyles = {
    brand: "text-brand-700 bg-brand-50 border-brand-200",
    emerald: "text-emerald-700 bg-emerald-50 border-emerald-200",
    amber: "text-amber-700 bg-amber-50 border-amber-200",
    rose: "text-rose-700 bg-rose-50 border-rose-200",
    indigo: "text-indigo-700 bg-indigo-50 border-indigo-200",
    purple: "text-purple-700 bg-purple-50 border-purple-200",
    blue: "text-blue-700 bg-blue-50 border-blue-200"
  }[color] || "text-slate-700 bg-slate-50 border-slate-200";

  return (
    <div
      onClick={onClick}
      className={`erp-card flex items-center justify-between transition-all hover:border-slate-400 ${onClick ? 'cursor-pointer' : ''}`}
    >
      <div>
        <span className="text-2xs font-semibold uppercase tracking-wider text-slate-500">{title}</span>
        <div className="text-lg font-bold text-slate-800 mt-0.5">{value}</div>
        {subtext && <span className="text-2xs text-slate-500 mt-1 block">{subtext}</span>}
      </div>
      {Icon && (
        <div className={`p-2.5 rounded border shrink-0 ${colorStyles}`}>
          <Icon className="w-5 h-5" />
        </div>
      )}
    </div>
  );
};

export default KPICard;
