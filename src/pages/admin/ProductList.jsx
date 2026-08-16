import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { productService } from '../../services/product.service';
import { MOCK_CATEGORIES } from '../../services/mockData';
import { useToast } from '../../context/ToastContext';
import Table from '../../components/common/Table';
import Pagination from '../../components/common/Pagination';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';
import Select from '../../components/common/Select';
import ImageUpload from '../../components/common/ImageUpload';
import { Plus, Search, Edit3, AlertTriangle, Package } from 'lucide-react';

const ProductList = () => {
  const { showToast } = useToast();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [lowStockOnly, setLowStockOnly] = useState(false);
  const [page, setPage] = useState(1);

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [imageValue, setImageValue] = useState('');

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm();

  const fetchProducts = () => {
    setLoading(true);
    productService.getAll({ search, category: categoryFilter, lowStock: lowStockOnly }).then(res => {
      setProducts(res.data || []);
    }).finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProducts();
  }, [search, categoryFilter, lowStockOnly]);

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setImageValue('');
    reset({
      name: '',
      sku: '',
      category: 'Groceries',
      description: '',
      unit: 'Pack',
      purchasePrice: '',
      price: '',
      mrp: '',
      minQty: 1,
      stock: 100,
      lowStockThreshold: 10,
      status: 'Active'
    });
    setIsAddOpen(true);
  };

  const handleOpenEdit = (p) => {
    setEditingProduct(p);
    setImageValue(p.image || '');
    setValue('name', p.name);
    setValue('sku', p.sku);
    setValue('category', p.category);
    setValue('description', p.description || '');
    setValue('unit', p.unit);
    setValue('purchasePrice', p.purchasePrice);
    setValue('price', p.price);
    setValue('mrp', p.mrp);
    setValue('minQty', p.minQty);
    setValue('stock', p.stock);
    setValue('lowStockThreshold', p.lowStockThreshold);
    setValue('status', p.status);
    setIsAddOpen(true);
  };

  const onSubmitForm = async (data) => {
    setSubmitting(true);
    try {
      const payload = {
        ...data,
        image: imageValue
      };

      if (editingProduct) {
        await productService.update(editingProduct.id, payload);
        showToast('Product details updated', 'success');
      } else {
        await productService.create(payload);
        showToast('New product added to inventory', 'success');
      }
      setIsAddOpen(false);
      fetchProducts();
    } catch (err) {
      showToast(err.message || 'Operation failed', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const columns = [
    {
      header: 'Image',
      accessor: 'image',
      cell: (r) => (
        <div className="w-10 h-10 border border-slate-200 rounded overflow-hidden bg-slate-50 shrink-0">
          <img src={r.image} alt={r.name} className="w-full h-full object-cover" />
        </div>
      )
    },
    {
      header: 'Product',
      accessor: 'name',
      cell: (r) => (
        <div>
          <div className="font-bold text-slate-800">{r.name}</div>
          <div className="text-3xs text-slate-500">{r.unit} • Min Qty: {r.minQty}</div>
        </div>
      )
    },
    { header: 'SKU', accessor: 'sku', cell: (r) => <span className="font-mono text-2xs">{r.sku}</span> },
    { header: 'Category', accessor: 'category' },
    { header: 'Selling Price', accessor: 'price', cell: (r) => <span className="font-bold text-brand-700">₹{r.price}</span> },
    { header: 'MRP', accessor: 'mrp', cell: (r) => <span className="line-through text-slate-400">₹{r.mrp}</span> },
    {
      header: 'Stock',
      accessor: 'stock',
      cell: (r) => {
        const isLow = r.stock <= r.lowStockThreshold;
        return (
          <div className="flex items-center gap-1">
            <span className={`font-bold ${isLow ? 'text-rose-700 font-extrabold' : 'text-slate-800'}`}>
              {r.stock} {r.unit}
            </span>
            {isLow && (
              <span className="bg-rose-100 text-rose-800 text-3xs font-extrabold px-1 rounded border border-rose-300">
                LOW STOCK
              </span>
            )}
          </div>
        );
      }
    },
    { header: 'Status', accessor: 'status', cell: (r) => <Badge status={r.status} /> },
    {
      header: 'Actions',
      cell: (r) => (
        <Button variant="outline" size="sm" icon={Edit3} onClick={() => handleOpenEdit(r)}>
          Edit
        </Button>
      )
    }
  ];

  return (
    <div className="space-y-4">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-4 rounded border border-slate-200 shadow-xs">
        <div>
          <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wide">Product Inventory Master</h2>
          <p className="text-2xs text-slate-500">Catalog items, SKUs, pricing, stock levels and minimum order thresholds</p>
        </div>
        <Button variant="primary" icon={Plus} onClick={handleOpenAdd}>
          Add Product
        </Button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3 bg-white p-3 rounded border border-slate-200">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search product name, SKU or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="erp-input pl-8"
          />
        </div>
        <div className="w-full sm:w-48">
          <Select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            placeholder="Filter Category (All)"
            options={MOCK_CATEGORIES.map(c => ({ label: c, value: c }))}
          />
        </div>
        <button
          onClick={() => setLowStockOnly(!lowStockOnly)}
          className={`px-3 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 border transition-colors ${
            lowStockOnly ? 'bg-rose-100 text-rose-800 border-rose-300 font-bold' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
          }`}
        >
          <AlertTriangle className="w-3.5 h-3.5" />
          <span>Low Stock Warning Only</span>
        </button>
      </div>

      <Table columns={columns} data={products} loading={loading} />
      <Pagination currentPage={page} totalItems={products.length} pageSize={10} onPageChange={setPage} />

      {/* Add / Edit Product Modal Form (Section 8 RHF validation) */}
      <Modal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        title={editingProduct ? "Edit Product Details" : "Add New Product"}
        maxWidth="max-w-lg"
      >
        <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-3">
          <ImageUpload
            value={imageValue}
            onChange={setImageValue}
            label="Product Thumbnail Image"
          />

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Product Name"
              placeholder="e.g. Fortune Sunflower Oil 5L"
              required
              error={errors.name}
              {...register('name', { required: 'Product name is required' })}
            />
            <Input
              label="SKU Code"
              placeholder="e.g. SKU-OIL-5L"
              required
              error={errors.sku}
              {...register('sku', { required: 'SKU is required' })}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Select
              label="Category"
              options={MOCK_CATEGORIES.map(c => ({ label: c, value: c }))}
              required
              error={errors.category}
              {...register('category', { required: 'Category is required' })}
            />
            <Input
              label="Unit (e.g. Pack, Jar, Bag, Box)"
              placeholder="Pack"
              required
              error={errors.unit}
              {...register('unit', { required: 'Unit is required' })}
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <Input
              label="Purchase Price (₹)"
              type="number"
              placeholder="620"
              required
              error={errors.purchasePrice}
              {...register('purchasePrice', { required: 'Required' })}
            />
            <Input
              label="Selling Price (₹)"
              type="number"
              placeholder="680"
              required
              error={errors.price}
              {...register('price', { required: 'Required' })}
            />
            <Input
              label="MRP (₹)"
              type="number"
              placeholder="750"
              required
              error={errors.mrp}
              {...register('mrp', { required: 'Required' })}
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <Input
              label="Current Stock"
              type="number"
              placeholder="100"
              required
              error={errors.stock}
              {...register('stock', { required: 'Required' })}
            />
            <Input
              label="Min Order Qty"
              type="number"
              placeholder="5"
              required
              error={errors.minQty}
              {...register('minQty', { required: 'Required' })}
            />
            <Input
              label="Low Stock Threshold"
              type="number"
              placeholder="20"
              required
              error={errors.lowStockThreshold}
              {...register('lowStockThreshold', { required: 'Required' })}
            />
          </div>

          <Select
            label="Product Status"
            options={[
              { label: 'Active', value: 'Active' },
              { label: 'Inactive', value: 'Inactive' }
            ]}
            {...register('status')}
          />

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200">
            <Button variant="outline" onClick={() => setIsAddOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" loading={submitting}>
              {editingProduct ? "Save Product" : "Create Product"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ProductList;
