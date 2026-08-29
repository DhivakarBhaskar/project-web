import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../utils/StoreContext';
import { ArrowLeft, Upload, Check } from 'lucide-react';

export default function AddProduct() {
  const navigate = useNavigate();
  const { addProduct } = useStore();

  const [formData, setFormData] = useState({
    name: '',
    category: 'Women',
    category_slug: 'women',
    price: '',
    original_price: '',
    stock: 10,
    description: '',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=80',
    badge: 'New Season',
    colors: 'Cream, Tan',
    sizes: 'Standard'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price) return;

    const newProd = {
      ...formData,
      price: parseFloat(formData.price),
      original_price: formData.original_price ? parseFloat(formData.original_price) : null,
      stock: parseInt(formData.stock),
      colors: formData.colors.split(',').map(s => s.trim()),
      sizes: formData.sizes.split(',').map(s => s.trim()),
    };

    addProduct(newProd);
    navigate('/admin/products');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 py-4">
      <button
        onClick={() => navigate('/admin/dashboard')}
        className="text-xs font-bold text-[#6F6961] hover:text-[#171513] flex items-center gap-1.5"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Console</span>
      </button>

      <div className="border-b border-[#D8D0C5] pb-4">
        <h1 className="font-serif-luxury text-3xl font-bold text-[#171513]">Add New Luxury Product</h1>
        <p className="text-xs text-[#6F6961]">Create a product listing synced automatically to customer catalog</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white border border-[#D8D0C5] rounded-2xl p-8 space-y-6 shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="sm:col-span-2 space-y-1">
            <label className="font-bold text-[#171513]">Product Title</label>
            <input
              type="text"
              required
              placeholder="e.g. Luna Leather Handbag"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-[#F5F1E9] border border-[#D8D0C5] rounded-xl p-3 text-xs focus:outline-none focus:border-[#A88957]"
            />
          </div>

          <div className="space-y-1">
            <label className="font-bold text-[#171513]">Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value, category_slug: e.target.value.toLowerCase() })}
              className="w-full bg-[#F5F1E9] border border-[#D8D0C5] rounded-xl p-3 text-xs focus:outline-none focus:border-[#A88957]"
            >
              <option value="Women">Women</option>
              <option value="Men">Men</option>
              <option value="Accessories">Accessories</option>
              <option value="Lifestyle">Lifestyle</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="font-bold text-[#171513]">Price (₹)</label>
            <input
              type="number"
              required
              placeholder="3499"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              className="w-full bg-[#F5F1E9] border border-[#D8D0C5] rounded-xl p-3 text-xs focus:outline-none focus:border-[#A88957]"
            />
          </div>

          <div className="space-y-1">
            <label className="font-bold text-[#171513]">Original Price (MRP ₹)</label>
            <input
              type="number"
              placeholder="4299"
              value={formData.original_price}
              onChange={(e) => setFormData({ ...formData, original_price: e.target.value })}
              className="w-full bg-[#F5F1E9] border border-[#D8D0C5] rounded-xl p-3 text-xs focus:outline-none focus:border-[#A88957]"
            />
          </div>

          <div className="space-y-1">
            <label className="font-bold text-[#171513]">Stock Quantity</label>
            <input
              type="number"
              required
              value={formData.stock}
              onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
              className="w-full bg-[#F5F1E9] border border-[#D8D0C5] rounded-xl p-3 text-xs focus:outline-none focus:border-[#A88957]"
            />
          </div>

          <div className="sm:col-span-2 space-y-1">
            <label className="font-bold text-[#171513]">Image URL (Unsplash Photography)</label>
            <input
              type="text"
              required
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              className="w-full bg-[#F5F1E9] border border-[#D8D0C5] rounded-xl p-3 text-xs focus:outline-none focus:border-[#A88957]"
            />
          </div>

          <div className="sm:col-span-2 space-y-1">
            <label className="font-bold text-[#171513]">Description</label>
            <textarea
              rows={3}
              required
              placeholder="Handcrafted luxury apparel specification..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full bg-[#F5F1E9] border border-[#D8D0C5] rounded-xl p-3 text-xs focus:outline-none focus:border-[#A88957]"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-4 bg-[#171513] hover:bg-[#A88957] text-[#EEE5D8] rounded-xl font-bold text-xs uppercase tracking-[0.15em] transition-colors shadow-md"
        >
          CREATE & PUBLISH TO STOREFRONT
        </button>
      </form>
    </div>
  );
}
