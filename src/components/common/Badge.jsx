import React from 'react';
import { STATUS_CONFIG } from '../../constants/orderStatus';

const Badge = ({ status, variant, className = "" }) => {
  const config = STATUS_CONFIG[status] || {
    bg: 'bg-slate-100',
    text: 'text-slate-800',
    border: 'border-slate-300',
    label: status || 'Unknown'
  };

  let customStyle = `${config.bg} ${config.text} ${config.border}`;

  if (variant === 'success' || status === 'Active') {
    customStyle = 'bg-emerald-100 text-emerald-800 border-emerald-300';
  } else if (variant === 'danger' || status === 'Inactive') {
    customStyle = 'bg-rose-100 text-rose-800 border-rose-300';
  } else if (variant === 'warning') {
    customStyle = 'bg-amber-100 text-amber-800 border-amber-300';
  } else if (variant === 'info') {
    customStyle = 'bg-blue-100 text-blue-800 border-blue-300';
  }

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-2xs font-semibold uppercase tracking-wider border ${customStyle} ${className}`}>
      {config.label || status}
    </span>
  );
};

export default Badge;
