import React, { useState, useEffect } from 'react';
import { reportService } from '../../services/report.service';
import Badge from '../../components/common/Badge';
import { Bell, CheckCircle2 } from 'lucide-react';

const NotificationsPage = () => {
  const [notifs, setNotifs] = useState([]);

  useEffect(() => {
    reportService.getNotifications().then(res => setNotifs(res.data || []));
  }, []);

  return (
    <div className="space-y-4 max-w-3xl">
      <div className="bg-white p-4 rounded border border-slate-200 shadow-xs">
        <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wide">System Notifications</h2>
        <p className="text-2xs text-slate-500">Live operational alerts, order status updates, low stock and payment collection alerts</p>
      </div>

      <div className="space-y-2">
        {notifs.map(n => (
          <div key={n.id} className="p-3 bg-white border border-slate-200 rounded flex items-start gap-3 shadow-xs">
            <div className="p-2 bg-blue-50 text-brand-700 rounded-full mt-0.5">
              <Bell className="w-4 h-4" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-slate-800">{n.title}</span>
                <span className="text-3xs text-slate-400 font-mono">{n.time}</span>
              </div>
              <p className="text-2xs text-slate-600 mt-0.5">{n.message}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationsPage;
