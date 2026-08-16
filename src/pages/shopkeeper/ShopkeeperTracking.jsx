import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { orderService } from '../../services/order.service';
import OrderTimeline from '../../components/common/OrderTimeline';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import { ArrowLeft, Clock, Store, MapPin, Truck } from 'lucide-react';

const ShopkeeperTracking = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    orderService.getById(id).then(res => setOrder(res)).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader message="Fetching Order Live Tracking Status..." />;
  if (!order) return <EmptyState title="Order Not Found" message="The requested order tracking record does not exist." />;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between bg-white p-3 rounded border border-slate-200 shadow-xs">
        <Button variant="outline" size="sm" icon={ArrowLeft} onClick={() => navigate('/shopkeeper/orders')}>
          Back to Orders
        </Button>
        <span className="font-mono font-bold text-xs text-brand-700">Order #{order.id}</span>
      </div>

      {/* Visual Tracking Progress (Section 16) */}
      <div className="bg-white p-3 rounded border border-slate-200 shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-2">
          <span className="font-bold text-xs text-slate-800 uppercase">Live Delivery Status</span>
          <Badge status={order.orderStatus} />
        </div>
        <OrderTimeline currentStatus={order.orderStatus} timeline={order.timeline} />
      </div>

      {/* Order Itemized Summary */}
      <div className="bg-white p-3 rounded border border-slate-200 shadow-xs space-y-2 text-xs">
        <h3 className="font-bold text-slate-800 uppercase text-2xs border-b border-slate-200 pb-1">Order Items Summary</h3>
        <div className="space-y-1 divide-y divide-slate-100">
          {order.items?.map((item, idx) => (
            <div key={idx} className="flex justify-between items-center text-2xs pt-1">
              <span>{item.name} (x{item.quantity})</span>
              <span className="font-bold text-slate-900">₹{(item.price * item.quantity).toLocaleString()}</span>
            </div>
          ))}
        </div>
        <div className="flex justify-between text-xs font-extrabold text-slate-900 border-t border-slate-200 pt-2">
          <span>Grand Total:</span>
          <span className="text-brand-700">₹{order.grandTotal?.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};

export default ShopkeeperTracking;
