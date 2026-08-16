import React, { useState, useEffect } from 'react';
import { productService } from '../../services/product.service';
import { MOCK_CATEGORIES } from '../../services/mockData';
import { useCart } from '../../context/CartContext';
import Button from '../../components/common/Button';
import Select from '../../components/common/Select';
import Loader from '../../components/common/Loader';
import { Search, ShoppingCart, Plus, Minus } from 'lucide-react';

const ShopkeeperProducts = () => {
  const { cartItems, addToCart, updateQuantity } = useCart();
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    productService.getAll({ search, category }).then(res => {
      setProducts(res.data || []);
    }).finally(() => setLoading(false));
  }, [search, category]);

  if (loading) return <Loader message="Loading B2B Product Catalog..." />;

  return (
    <div className="space-y-3">
      {/* Header & Search */}
      <div className="bg-white p-3 rounded border border-slate-200 shadow-xs space-y-2">
        <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wide">Wholesale Catalog</h2>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search product name or SKU..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="erp-input pl-8 py-1.5"
            />
          </div>
          <div className="w-36">
            <Select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Category (All)"
              options={MOCK_CATEGORIES.map(c => ({ label: c, value: c }))}
            />
          </div>
        </div>
      </div>

      {/* Product List Grid (Section 14) */}
      <div className="space-y-2">
        {products.map(product => {
          const inCart = cartItems.find(i => i.productId === product.id);
          const isAvailable = product.stock > 0;

          return (
            <div key={product.id} className="p-3 bg-white border border-slate-200 rounded shadow-2xs flex items-center gap-3">
              <div className="w-14 h-14 border border-slate-200 rounded overflow-hidden bg-slate-50 shrink-0">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>

              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-xs text-slate-900 truncate">{product.name}</h4>
                <div className="text-3xs text-slate-500">Unit: {product.unit} • SKU: {product.sku}</div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="font-extrabold text-xs text-brand-700">₹{product.price}</span>
                  <span className="line-through text-3xs text-slate-400">₹{product.mrp}</span>
                  <span className={`text-3xs font-semibold px-1 rounded ${isAvailable ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                    {isAvailable ? `In Stock (${product.stock})` : 'Out of Stock'}
                  </span>
                </div>
              </div>

              {/* Quantity selector & Add to Cart button */}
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
                    disabled={!isAvailable}
                    onClick={() => addToCart(product, 1)}
                  >
                    ADD TO CART
                  </Button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ShopkeeperProducts;
