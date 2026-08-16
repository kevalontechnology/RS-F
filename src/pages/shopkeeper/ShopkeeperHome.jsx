import React, { useState, useEffect } from 'react';
import { productService } from '../../services/product.service';
import { orderService } from '../../services/order.service';
import { MOCK_CATEGORIES } from '../../services/mockData';
import { useCart } from '../../context/CartContext';
import { useNavigate, Link } from 'react-router-dom';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import { ShoppingBag, ArrowRight, Tag, Sparkles, Clock, CheckCircle2 } from 'lucide-react';

const ShopkeeperHome = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [products, setProducts] = useState([]);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      productService.getAll(),
      orderService.getAll({ customerId: 'CUST-001' })
    ]).then(([prodRes, ordRes]) => {
      setProducts(prodRes.data || []);
      setRecentOrders(ordRes.data || []);
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader message="Loading Shopkeeper B2B Store..." />;

  const featured = products.slice(0, 4);
  const activeOrder = recentOrders[0];

  return (
    <div className="space-y-4">
      {/* Promotional B2B Banner */}
      <div className="bg-brand-900 text-white p-4 rounded-lg shadow-md relative overflow-hidden">
        <div className="relative z-10 space-y-1">
          <span className="bg-amber-400 text-slate-950 text-3xs font-extrabold px-2 py-0.5 rounded uppercase">
            Special Scheme
          </span>
          <h2 className="text-base font-extrabold">Monsoon Bulk Discount Sale</h2>
          <p className="text-2xs text-brand-200">Get 5% extra cashback on orders above ₹10,000!</p>
        </div>
      </div>

      {/* Active Order Banner if present */}
      {activeOrder && (
        <div className="bg-white p-3 rounded border border-brand-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-brand-600 animate-pulse" />
              <span className="font-bold text-slate-800">Active Order #{activeOrder.id}</span>
            </div>
            <Badge status={activeOrder.orderStatus} />
          </div>
          <p className="text-2xs text-slate-600">Grand Total: ₹{activeOrder.grandTotal?.toLocaleString()} • Date: {activeOrder.date}</p>
          <Link
            to={`/shopkeeper/tracking/${activeOrder.id}`}
            className="text-2xs font-bold text-brand-700 hover:underline inline-flex items-center gap-1 pt-1"
          >
            <span>Track Order Timeline</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      )}

      {/* Categories Grid (Section 14) */}
      <div className="space-y-2">
        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Browse Product Categories</h3>
        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          {MOCK_CATEGORIES.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => navigate('/shopkeeper/products')}
              className="p-2.5 bg-white border border-slate-200 rounded hover:border-brand-500 transition-colors font-semibold text-slate-700 text-2xs shadow-2xs"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Wholesale Products */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Featured Stock</h3>
          <Link to="/shopkeeper/products" className="text-2xs font-bold text-brand-700 hover:underline">
            View All Catalog →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {featured.map(product => (
            <div key={product.id} className="bg-white p-2.5 border border-slate-200 rounded shadow-2xs flex flex-col justify-between space-y-2">
              <div className="w-full h-24 bg-slate-50 rounded overflow-hidden">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="font-bold text-xs text-slate-900 line-clamp-1">{product.name}</h4>
                <div className="text-3xs text-slate-500">{product.unit}</div>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="font-extrabold text-xs text-brand-700">₹{product.price}</span>
                  <span className="line-through text-3xs text-slate-400">₹{product.mrp}</span>
                </div>
              </div>
              <Button variant="primary" size="sm" onClick={() => addToCart(product, 1)}>
                + Add to Cart
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShopkeeperHome;
