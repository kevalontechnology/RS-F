import React, { useState, useEffect } from 'react';
import { orderService } from '../../services/order.service';
import { useNavigate } from 'react-router-dom';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import { Clock, Eye, ArrowRight } from 'lucide-react';

const ShopkeeperOrders = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    orderService.getAll({ customerId: 'CUST-001' }).then(res => {
      setOrders(res.data || []);
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader message="Loading Shop Orders History..." />;
  if (orders.length === 0) return <EmptyState title="No Orders Yet" message="You have not placed any wholesale orders yet." />;

  return (
    <div className="space-y-3">
      <div className="bg-white p-3 rounded border border-slate-200 shadow-xs">
        <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wide">My Order History ({orders.length})</h2>
      </div>

      <div className="space-y-2">
        {orders.map(order => (
          <div key={order.id} className="p-3 bg-white border border-slate-200 rounded shadow-2xs space-y-2 text-xs">
            <div className="flex items-center justify-between font-bold border-b border-slate-100 pb-1.5">
              <span className="font-mono text-brand-700">{order.id}</span>
              <span className="text-slate-900">₹{order.grandTotal?.toLocaleString()}</span>
            </div>

            <div className="flex items-center justify-between text-2xs text-slate-500">
              <span>Date: {order.date}</span>
              <div className="flex gap-1">
                <Badge status={order.orderStatus} />
                <Badge status={order.paymentStatus} />
              </div>
            </div>

            <div className="pt-1 border-t border-slate-100 flex justify-end">
              <Button
                variant="outline"
                size="sm"
                icon={Eye}
                onClick={() => navigate(`/shopkeeper/tracking/${order.id}`)}
              >
                Track Live Order
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShopkeeperOrders;
