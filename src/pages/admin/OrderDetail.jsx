import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { orderService } from '../../services/order.service';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import OrderTimeline from '../../components/common/OrderTimeline';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import { ArrowLeft, Printer, ShoppingBag, Store, User, MapPin, CreditCard, Truck } from 'lucide-react';

const OrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    orderService.getById(id).then(res => setOrder(res)).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader message="Fetching Order Details..." />;
  if (!order) return <EmptyState title="Order Not Found" message="The requested order invoice does not exist." />;

  return (
    <div className="space-y-4">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-4 rounded border border-slate-200 shadow-xs print:hidden">
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" icon={ArrowLeft} onClick={() => navigate('/admin/orders')}>
            Back to Orders
          </Button>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-extrabold font-mono text-brand-700">Order #{order.id}</h2>
              <Badge status={order.orderStatus} />
              <Badge status={order.paymentStatus} />
            </div>
            <p className="text-2xs text-slate-500">Placed on {order.date} • Route: {order.routeName}</p>
          </div>
        </div>

        <Button variant="outline" size="sm" icon={Printer} onClick={() => window.print()}>
          Print Tax Invoice
        </Button>
      </div>

      {/* Visual Timeline Tracking */}
      <div className="erp-card">
        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">Order Lifecycle Progression</h3>
        <OrderTimeline currentStatus={order.orderStatus} timeline={order.timeline} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left Column: Products List & Pricing Breakdown */}
        <div className="lg:col-span-2 space-y-4">
          <div className="erp-card space-y-3">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b border-slate-200 pb-2">
              Ordered Products List
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200 text-slate-700">
                    <th className="p-2">#</th>
                    <th className="p-2">Product Name</th>
                    <th className="p-2 text-right">Price</th>
                    <th className="p-2 text-center">Qty</th>
                    <th className="p-2 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {order.items?.map((item, idx) => (
                    <tr key={idx}>
                      <td className="p-2 text-slate-400 font-mono text-2xs">{idx + 1}</td>
                      <td className="p-2 font-semibold text-slate-800">{item.name}</td>
                      <td className="p-2 text-right">₹{item.price?.toLocaleString()}</td>
                      <td className="p-2 text-center font-bold text-brand-700">{item.quantity}</td>
                      <td className="p-2 text-right font-bold text-slate-900">₹{(item.price * item.quantity).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Price Calculations */}
            <div className="flex justify-end pt-3 border-t border-slate-200">
              <div className="w-64 space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal Amount:</span>
                  <span className="font-semibold">₹{order.amount?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>GST Tax (5%):</span>
                  <span className="font-semibold">₹{order.tax?.toLocaleString()}</span>
                </div>
                {order.discount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Special Discount:</span>
                    <span className="font-semibold">- ₹{order.discount?.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-extrabold text-slate-900 border-t border-slate-300 pt-2">
                  <span>Grand Total:</span>
                  <span className="text-brand-700">₹{order.grandTotal?.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Customer, Salesman, Payment & Delivery Details */}
        <div className="space-y-4">
          <div className="erp-card space-y-3">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b border-slate-200 pb-2">
              Customer Information
            </h3>
            <div className="space-y-1 text-xs">
              <div className="font-bold text-slate-900">{order.customerName}</div>
              <div className="text-2xs text-slate-600">{order.address}</div>
              <div className="text-2xs text-slate-500 mt-1">Route: <span className="font-semibold text-slate-800">{order.routeName}</span></div>
            </div>
          </div>

          <div className="erp-card space-y-3">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b border-slate-200 pb-2">
              Salesman & Delivery Info
            </h3>
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Salesman:</span>
                <span className="font-bold text-slate-800">{order.salesmanName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Delivery Status:</span>
                <span className="font-semibold text-slate-800">{order.deliveryStatus}</span>
              </div>
            </div>
          </div>

          <div className="erp-card space-y-3">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b border-slate-200 pb-2">
              Payment Summary
            </h3>
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Payment Status:</span>
                <Badge status={order.paymentStatus} />
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Amount Paid:</span>
                <span className="font-bold text-emerald-700">₹{order.paidAmount?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Pending Amount:</span>
                <span className="font-bold text-rose-700">₹{Math.max(0, order.grandTotal - order.paidAmount).toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
