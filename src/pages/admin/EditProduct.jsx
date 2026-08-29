import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../../utils/StoreContext';
import { ArrowLeft, Save } from 'lucide-react';

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, updateProduct } = useStore();

  const existingProduct = products.find((p) => p.id === id);

  const [formData, setFormData] = useState({
    name: '',
    category: 'Women',
    category_slug: 'women',
    price: '',
    original_price: '',
    stock: 10,
    description: '',
    image: '',
    badge: 'Luxury Drop'
  });

  useEffect(() => {
    if (existingProduct) {
      setFormData({
        name: existingProduct.name || '',
        category: existingProduct.category || 'Women',
        category_slug: existingProduct.category_slug || 'women',
        price: existingProduct.price || '',
        original_price: existingProduct.original_price || '',
        stock: existingProduct.stock || 10,
        description: existingProduct.description || '',
        image: existingProduct.image || '',
        badge: existingProduct.badge || 'Luxury Drop'
      });
    }
  }, [existingProduct]);

  if (!existingProduct) {
    return (
      <div className="max-w-md mx-auto py-16 text-center space-y-4 page-fade-enter">
        <h2 className="font-serif-luxury text-2xl font-bold text-[#151412]">Product Not Found</h2>
        <p className="text-xs text-[#706A62]">No catalog item exists with reference ID #{id}.</p>
        <button
          onClick={() => navigate('/admin/products')}
          className="px-6 py-2.5 bg-[#151412] text-[#EEE6DA] rounded-xl text-xs font-bold uppercase tracking-wider"
        >
          Return to Products
        </button>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price) return;

    updateProduct({
      id: existingProduct.id,
      ...formData,
      price: parseFloat(formData.price),
      original_price: formData.original_price ? parseFloat(formData.original_price) : null,
      stock: parseInt(formData.stock)
    });

    navigate('/admin/products');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 py-4 page-fade-enter">
      <button
        onClick={() => navigate('/admin/products')}
        className="text-xs font-bold text-[#706A62] hover:text-[#151412] flex items-center gap-1.5"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Products Directory</span>
      </button>

      <div className="border-b border-[#DDD4C8] pb-4">
        <span className="editorial-number">PRODUCT CONCIERGE</span>
        <h1 className="font-serif-luxury text-3xl font-bold text-[#151412]">Edit Catalog Piece</h1>
        <p className="text-xs text-[#706A62]">Update pricing, metadata, stock, and photography for #{existingProduct.id}</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white border border-[#DDD4C8] rounded-2xl p-8 space-y-6 shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="sm:col-span-2 space-y-1">
            <label className="font-bold text-[#151412]">Product Title</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-[#F7F3EC] border border-[#DDD4C8] rounded-xl p-3 text-xs focus:outline-none focus:border-[#A88755]"
            />
          </div>

          <div className="space-y-1">
            <label className="font-bold text-[#151412]">Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value, category_slug: e.target.value.toLowerCase() })}
              className="w-full bg-[#F7F3EC] border border-[#DDD4C8] rounded-xl p-3 text-xs focus:outline-none focus:border-[#A88755]"
            >
              <option value="Women">Women</option>
              <option value="Men">Men</option>
              <option value="Accessories">Accessories</option>
              <option value="Lifestyle">Lifestyle</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="font-bold text-[#151412]">Price (₹)</label>
            <input
              type="number"
              required
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              className="w-full bg-[#F7F3EC] border border-[#DDD4C8] rounded-xl p-3 text-xs focus:outline-none focus:border-[#A88755]"
            />
          </div>

          <div className="space-y-1">
            <label className="font-bold text-[#151412]">Original Price (MRP ₹)</label>
            <input
              type="number"
              value={formData.original_price}
              onChange={(e) => setFormData({ ...formData, original_price: e.target.value })}
              className="w-full bg-[#F7F3EC] border border-[#DDD4C8] rounded-xl p-3 text-xs focus:outline-none focus:border-[#A88755]"
            />
          </div>

          <div className="space-y-1">
            <label className="font-bold text-[#151412]">Stock Inventory Level</label>
            <input
              type="number"
              required
              value={formData.stock}
              onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
              className="w-full bg-[#F7F3EC] border border-[#DDD4C8] rounded-xl p-3 text-xs focus:outline-none focus:border-[#A88755]"
            />
          </div>

          <div className="sm:col-span-2 space-y-1">
            <label className="font-bold text-[#151412]">Image URL</label>
            <input
              type="text"
              required
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              className="w-full bg-[#F7F3EC] border border-[#DDD4C8] rounded-xl p-3 text-xs focus:outline-none focus:border-[#A88755]"
            />
          </div>

          <div className="sm:col-span-2 space-y-1">
            <label className="font-bold text-[#151412]">Description</label>
            <textarea
              rows={3}
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full bg-[#F7F3EC] border border-[#DDD4C8] rounded-xl p-3 text-xs focus:outline-none focus:border-[#A88755]"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-4 bg-[#151412] hover:bg-[#A88755] text-[#EEE6DA] rounded-xl font-bold text-xs uppercase tracking-[0.15em] transition-colors shadow-md flex items-center justify-center gap-2"
        >
          <Save className="w-4 h-4" />
          <span>SAVE CHANGES TO STOREFRONT</span>
        </button>
      </form>
    </div>
  );
}

