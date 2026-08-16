import React from 'react';
import { CheckCircle2, Clock, Truck, Package, XCircle, RefreshCw } from 'lucide-react';
import { ORDER_STATUS } from '../../constants/orderStatus';

const STAGES = [
  ORDER_STATUS.PLACED,
  ORDER_STATUS.CONFIRMED,
  ORDER_STATUS.PROCESSING,
  ORDER_STATUS.READY_FOR_DELIVERY,
  ORDER_STATUS.OUT_FOR_DELIVERY,
  ORDER_STATUS.DELIVERED
];

const OrderTimeline = ({ currentStatus, timeline = [] }) => {
  const isCancelled = currentStatus === ORDER_STATUS.CANCELLED;
  const isReturned = currentStatus === ORDER_STATUS.RETURNED;

  const currentIdx = STAGES.indexOf(currentStatus);

  return (
    <div className="w-full py-4 px-2">
      {isCancelled || isReturned ? (
        <div className="flex items-center justify-center p-3 rounded bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold gap-2">
          {isCancelled ? <XCircle className="w-5 h-5 text-rose-600" /> : <RefreshCw className="w-5 h-5 text-purple-600" />}
          <span>Order status is {currentStatus}</span>
        </div>
      ) : (
        <div className="relative flex items-center justify-between w-full">
          {/* Connector Line */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-200 z-0" />
          <div
            className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-emerald-500 z-0 transition-all duration-500"
            style={{ width: `${Math.max(0, (currentIdx / (STAGES.length - 1)) * 100)}%` }}
          />

          {STAGES.map((stage, idx) => {
            const isPassed = idx <= currentIdx;
            const isCurrent = idx === currentIdx;

            return (
              <div key={stage} className="relative z-10 flex flex-col items-center group">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    isPassed
                      ? 'bg-emerald-600 text-white ring-4 ring-emerald-100'
                      : 'bg-white border-2 border-slate-300 text-slate-400'
                  } ${isCurrent ? 'scale-110' : ''}`}
                >
                  {isPassed ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                </div>
                <span
                  className={`text-2xs font-semibold mt-2 text-center max-w-[80px] leading-tight ${
                    isPassed ? 'text-emerald-800' : 'text-slate-500'
                  }`}
                >
                  {stage}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* History Log */}
      {timeline.length > 0 && (
        <div className="mt-6 border-t border-slate-200 pt-3">
          <h4 className="text-2xs font-bold text-slate-700 uppercase tracking-wider mb-2">Audit Log / History</h4>
          <div className="space-y-2">
            {timeline.map((item, index) => (
              <div key={index} className="flex items-start justify-between text-2xs text-slate-600 bg-slate-50 p-2 rounded border border-slate-200">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-800 uppercase">{item.status}</span>
                  <span className="text-slate-500">— {item.note || 'Updated'}</span>
                </div>
                <span className="text-slate-400 text-3xs font-mono">{item.date}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderTimeline;
