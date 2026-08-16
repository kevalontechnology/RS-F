import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { orderService } from '../../services/order.service';
import { useToast } from '../../context/ToastContext';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import { ShoppingBag, Plus, Minus, Trash2, CheckCircle2, ArrowLeft } from 'lucide-react';

const ShopkeeperCart = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    clearCart,
    estimatedSubtotal,
    estimatedTax,
    estimatedTotal
  } = useCart();

  const [submitting, setSubmitting] = useState(false);

  const handlePlaceOrder = async () => {
    if (cartItems.length === 0) return;
    setSubmitting(true);
    try {
      const payload = {
        customerId: 'CUST-001',
        customerName: 'Patel Store',
        items: cartItems.map(i => ({ productId: i.productId, quantity: i.quantity }))
      };

      const res = await orderService.create(payload);
      showToast(`Order #${res.id} placed successfully! Backend Grand Total: ₹${res.grandTotal}`, 'success');
      clearCart();
      navigate(`/shopkeeper/tracking/${res.id}`);
    } catch (err) {
      showToast(err.message || 'Order submission failed', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <EmptyState
        title="Your Cart is Empty"
        message="Browse wholesale products and add items to place a new order."
        actionLabel="Browse Wholesale Catalog"
        onAction={() => navigate('/shopkeeper/products')}
      />
    );
  }

  return (
    <div className="space-y-3">
      {/* Header Bar */}
      <div className="flex items-center justify-between bg-white p-3 rounded border border-slate-200 shadow-xs">
        <Button variant="outline" size="sm" icon={ArrowLeft} onClick={() => navigate('/shopkeeper/products')}>
          Back to Shop
        </Button>
        <span className="text-xs font-bold text-slate-800 uppercase">Cart ({cartItems.length} Items)</span>
      </div>

      {/* Cart Items Table (Section 15) */}
      <div className="bg-white rounded border border-slate-200 shadow-xs divide-y divide-slate-200">
        {cartItems.map(item => (
          <div key={item.productId} className="p-3 flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border border-slate-200 rounded overflow-hidden bg-slate-50 shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 line-clamp-1">{item.name}</h4>
                <div className="text-2xs text-slate-500">Unit Price: ₹{item.price}</div>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded border border-slate-300">
                <button
                  onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                  className="p-0.5 text-slate-700 hover:bg-slate-200 rounded"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-5 text-center font-bold text-xs text-slate-900">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                  className="p-0.5 text-slate-700 hover:bg-slate-200 rounded"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <span className="font-extrabold text-slate-900 w-16 text-right">
                ₹{(item.price * item.quantity).toLocaleString()}
              </span>

              <button onClick={() => removeFromCart(item.productId)} className="text-rose-500 hover:text-rose-700 p-1">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pricing Breakdown Bottom Card (Section 15) */}
      <div className="bg-white p-3 rounded border border-slate-200 shadow-xs space-y-2 text-xs">
        <div className="flex justify-between text-slate-600">
          <span>Subtotal:</span>
          <span className="font-semibold">₹{estimatedSubtotal.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-slate-600">
          <span>GST Tax (5%):</span>
          <span className="font-semibold">₹{estimatedTax.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-slate-600">
          <span>Delivery Charges:</span>
          <span className="font-semibold text-emerald-700">FREE</span>
        </div>
        <div className="flex justify-between text-sm font-extrabold text-slate-900 border-t border-slate-200 pt-2">
          <span>Grand Total:</span>
          <span className="text-brand-700 text-base">₹{estimatedTotal.toLocaleString()}</span>
        </div>

        <div className="pt-2">
          <Button
            variant="success"
            size="lg"
            loading={submitting}
            icon={CheckCircle2}
            onClick={handlePlaceOrder}
            className="w-full justify-center py-2.5 font-bold text-sm"
          >
            PLACE ORDER NOW
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ShopkeeperCart;
