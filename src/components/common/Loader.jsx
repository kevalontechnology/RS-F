import React from 'react';
import { Loader2 } from 'lucide-react';

const Loader = ({ type = 'spinner', rows = 5, cols = 4, message = 'Loading data...' }) => {
  if (type === 'table') {
    return (
      <div className="w-full border border-slate-200 rounded bg-white overflow-hidden animate-pulse">
        <div className="bg-slate-100 h-9 border-b border-slate-200 w-full" />
        <div className="p-3 space-y-3">
          {Array.from({ length: rows }).map((_, rIdx) => (
            <div key={rIdx} className="flex gap-4 items-center">
              {Array.from({ length: cols }).map((_, cIdx) => (
                <div key={cIdx} className="h-4 bg-slate-200 rounded flex-1" />
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'card') {
    return (
      <div className="p-4 border border-slate-200 rounded bg-white animate-pulse space-y-2">
        <div className="h-3 bg-slate-200 rounded w-1/3" />
        <div className="h-6 bg-slate-300 rounded w-1/2" />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center p-8 text-slate-500 gap-2">
      <Loader2 className="w-6 h-6 animate-spin text-brand-600" />
      <span className="text-xs font-medium">{message}</span>
    </div>
  );
};

export default Loader;
