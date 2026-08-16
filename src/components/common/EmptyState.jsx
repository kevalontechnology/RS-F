import React from 'react';
import { PackageOpen } from 'lucide-react';
import Button from './Button';

const EmptyState = ({
  title = "No Data Found",
  message = "There are no records matching your current filter criteria.",
  icon: Icon = PackageOpen,
  actionLabel,
  onAction
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 bg-white border border-slate-200 rounded text-center my-2">
      <div className="p-3 bg-slate-100 rounded-full text-slate-400 mb-2">
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">{title}</h3>
      <p className="text-2xs text-slate-500 max-w-sm mt-1 mb-4">{message}</p>
      {actionLabel && onAction && (
        <Button variant="primary" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
