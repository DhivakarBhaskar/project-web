import React, { useState } from 'react';
import ProductCard from '../../components/customer/ProductCard';
import { useStore } from '../../utils/StoreContext';
import { Search } from 'lucide-react';

export default function ProductCatalog() {
  const { products } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || product.category.toLowerCase() === categoryFilter.toLowerCase();
    return matchesSearch && matchesCategory;
  }).sort((a, b) => {
    if (sortBy === 'price_asc') return a.price - b.price;
    if (sortBy === 'price_desc') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0;
  });

  return (
    <div className="space-y-10 py-4 page-fade-enter">
      {/* Editorial Header (Section 9 Specification) */}
      <div className="border-b border-[#DDD4C8] pb-6 space-y-2 text-left">
        <span className="editorial-number">01 / THE COLLECTION</span>
        <h1 className="font-serif-luxury text-4xl sm:text-5xl font-bold text-[#151412]">ALL PIECES</h1>
        <p className="text-xs text-[#706A62] italic">"Curated essentials for everyday living."</p>
      </div>

      {/* Compact & Refined Filter Bar */}
      <div className="bg-white border border-[#DDD4C8] rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between shadow-sm">
        <div className="relative w-full md:w-80">
          <input
            type="text"
            placeholder="Search pieces..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#F7F3EC] border border-[#DDD4C8] rounded-xl py-2.5 pl-10 pr-4 text-xs text-[#151412] placeholder-[#706A62] focus:outline-none focus:border-[#A88755]"
          />
          <Search className="w-4 h-4 text-[#706A62] absolute left-3.5 top-1/2 -translate-y-1/2" />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-[#F7F3EC] border border-[#DDD4C8] rounded-xl px-4 py-2.5 text-xs font-semibold text-[#151412] focus:outline-none focus:border-[#A88755]"
          >
            <option value="all">All Categories</option>
            <option value="women">Women</option>
            <option value="men">Men</option>
            <option value="accessories">Accessories</option>
            <option value="lifestyle">Lifestyle</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-[#F7F3EC] border border-[#DDD4C8] rounded-xl px-4 py-2.5 text-xs font-semibold text-[#151412] focus:outline-none focus:border-[#A88755]"
          >
            <option value="featured">Sort by Featured</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white border border-[#DDD4C8] rounded-2xl p-12 text-center space-y-4 max-w-lg mx-auto">
          <h3 className="font-serif-luxury text-xl font-bold text-[#151412]">No Pieces Found</h3>
          <p className="text-xs text-[#706A62]">No products match your selected filters.</p>
          <button
            onClick={() => { setSearchQuery(''); setCategoryFilter('all'); }}
            className="px-6 py-2.5 bg-[#151412] text-[#EEE6DA] rounded-xl text-xs font-bold uppercase tracking-wider"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
