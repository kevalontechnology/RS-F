import React, { useState, useEffect } from 'react';
import { productService } from '../../services/product.service';
import { customerService } from '../../services/customer.service';
import { orderService } from '../../services/order.service';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Select from '../../components/common/Select';
import Loader from '../../components/common/Loader';
import { Search, ShoppingCart, Plus, Minus, Trash2, ArrowLeft, CheckCircle2 } from 'lucide-react';

const CreateSalesmanOrder = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const {
    cartItems,
    selectedCustomer,
    setSelectedCustomer,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart
  } = useCart();

  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      productService.getAll({ search }),
      customerService.getAll()
    ]).then(([prodRes, custRes]) => {
      setProducts(prodRes.data || []);
      setCustomers(custRes.data || []);
      if (!selectedCustomer && custRes.data?.length > 0) {
        setSelectedCustomer(custRes.data[0]);
      }
    }).finally(() => setLoading(false));
  }, [search]);

  // Submit Order - Backend Authoritative Totals
  const handleSubmitOrder = async () => {
    if (!selectedCustomer) {
      showToast('Please select a customer shop', 'warning');
      return;
    }
    if (cartItems.length === 0) {
      showToast('Cart is empty. Add products to submit order.', 'warning');
      return;
    }

    setSubmitting(true);
    try {
      // Send raw product IDs and quantities to server
      const payload = {
        customerId: selectedCustomer.id,
        items: cartItems.map(i => ({ productId: i.productId, quantity: i.quantity }))
      };

      const serverResult = await orderService.create(payload);
      showToast(`Order #${serverResult.id} created! Server verified grand total: ₹${serverResult.grandTotal}`, 'success');
      clearCart();
      navigate('/salesman/dashboard');
    } catch (err) {
      showToast(err.message || 'Order submission failed', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader message="Loading Ordering Catalog..." />;

  return (
    <div className="space-y-3">
      {/* Step 1: Customer Selection */}
      <div className="bg-white p-3 rounded border border-slate-200 shadow-xs space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-2xs font-bold text-slate-800 uppercase">1. Customer Selection</span>
          <Button variant="outline" size="sm" icon={ArrowLeft} onClick={() => navigate('/salesman/dashboard')}>
            Exit
          </Button>
        </div>
        <Select
          value={selectedCustomer?.id || ''}
          onChange={(e) => {
            const found = customers.find(c => c.id === e.target.value);
            if (found) setSelectedCustomer(found);
          }}
          options={customers.map(c => ({ label: `${c.shopName} (${c.area})`, value: c.id }))}
        />
      </div>

      {/* Step 2: Product Search */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search catalog product name or SKU..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="erp-input pl-8 py-2"
        />
      </div>

      {/* Step 3: Product List with Quick Qty Selectors */}
      <div className="space-y-2">
        <span className="text-2xs font-bold text-slate-800 uppercase px-1">2. Product Catalog</span>
        {products.map(product => {
          const inCart = cartItems.find(i => i.productId === product.id);
          const isOut = product.stock <= 0;

          return (
            <div key={product.id} className="p-3 bg-white border border-slate-200 rounded shadow-xs flex items-center justify-between gap-3">
              <div className="w-12 h-12 border border-slate-200 rounded overflow-hidden bg-slate-50 shrink-0">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>

              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-xs text-slate-900 truncate">{product.name}</h4>
                <div className="text-3xs text-slate-500">{product.unit} • Stock: {product.stock}</div>
                <div className="text-xs font-extrabold text-brand-700 mt-0.5">₹{product.price}</div>
              </div>

              {/* Quantity Controls */}
              <div className="shrink-0">
                {inCart ? (
                  <div className="flex items-center gap-1 bg-slate-100 p-1 rounded border border-slate-300">
                    <button
                      onClick={() => updateQuantity(product.id, inCart.quantity - 1)}
                      className="p-1 text-slate-700 hover:bg-slate-200 rounded"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-6 text-center font-bold text-xs text-slate-900">{inCart.quantity}</span>
                    <button
                      onClick={() => updateQuantity(product.id, inCart.quantity + 1)}
                      className="p-1 text-slate-700 hover:bg-slate-200 rounded"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <Button
                    variant="primary"
                    size="sm"
                    disabled={isOut}
                    onClick={() => addToCart(product, product.minQty || 1)}
                  >
                    {isOut ? 'Out of Stock' : 'Add to Order'}
                  </Button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Step 4: Cart Summary Banner */}
      {cartItems.length > 0 && (
        <div className="sticky bottom-16 bg-slate-900 text-white p-3 rounded shadow-xl space-y-2 animate-slide-up">
          <div className="flex items-center justify-between text-xs border-b border-slate-800 pb-2">
            <span className="font-bold">Cart Items ({cartItems.length})</span>
            <span className="text-2xs text-slate-400">Total estimated by server</span>
          </div>

          <div className="max-h-32 overflow-y-auto space-y-1 divide-y divide-slate-800">
            {cartItems.map(item => (
              <div key={item.productId} className="flex justify-between items-center text-2xs pt-1">
                <span className="truncate max-w-[180px]">{item.name} (x{item.quantity})</span>
                <div className="flex items-center gap-2">
                  <span className="font-bold">₹{item.price * item.quantity}</span>
                  <button onClick={() => removeFromCart(item.productId)} className="text-rose-400 hover:text-rose-300">
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-800">
            <Button
              variant="success"
              size="lg"
              loading={submitting}
              icon={CheckCircle2}
              onClick={handleSubmitOrder}
              className="w-full justify-center py-2.5 font-bold"
            >
              SUBMIT ORDER TO SERVER
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateSalesmanOrder;
