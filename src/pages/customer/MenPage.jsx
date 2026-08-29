import React from 'react';
import ProductCard from '../../components/customer/ProductCard';
import { useStore } from '../../utils/StoreContext';

export default function MenPage() {
  const { products } = useStore();
  const menProducts = products.filter((p) => p.category.toLowerCase() === 'men');
  const editorPick = menProducts[0] || products[1];

  return (
    <div className="space-y-16 py-4 page-fade-enter">
      {/* Editorial Header (Section 11 Specification) */}
      <div className="border-b border-[#DDD4C8] pb-6 space-y-2 text-left">
        <span className="editorial-number">01 / MEN</span>
        <h1 className="font-serif-luxury text-4xl sm:text-5xl font-bold text-[#151412]">MEN'S COLLECTION</h1>
        <p className="text-xs text-[#706A62] italic">"Style for every story."</p>
      </div>

      {/* Large Lifestyle Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden h-80 border border-[#DDD4C8] flex items-center justify-center p-8 text-center text-white">
        <img
          src="https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1400&q=80"
          alt="Men Collection"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#151412]/50" />
        <div className="relative z-10 space-y-2 max-w-xl">
          <span className="editorial-number text-[#A88755]">TAILORED ESSENTIALS</span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold">MENSWEAR EDIT</h2>
          <p className="text-xs text-[#EEE6DA]/90">Precision craftsmanship, architectural silhouettes, and organic flax linen outerwear.</p>
        </div>
      </div>

      {/* NEW ARRIVALS Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-[#DDD4C8] pb-3">
          <h3 className="font-serif-luxury text-2xl font-bold text-[#151412]">NEW ARRIVALS</h3>
          <span className="text-xs font-bold text-[#A88755] uppercase tracking-wider">01 / 02</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {menProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* EDITOR'S PICK (Section 11 Specification: Asymmetric Layout) */}
      {editorPick && (
        <div className="bg-[#EEE6DA]/60 border border-[#DDD4C8] rounded-3xl p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 relative h-96 rounded-2xl overflow-hidden border border-[#DDD4C8]">
            <img
              src={editorPick.image}
              alt={editorPick.name}
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="lg:col-span-5 space-y-4 text-left">
            <span className="editorial-number">EDITOR'S SELECTION</span>
            <h3 className="font-serif-luxury text-3xl font-bold text-[#151412]">{editorPick.name}</h3>
            <p className="text-xs text-[#706A62] leading-relaxed">{editorPick.description}</p>
            <div className="text-xl font-bold text-[#151412]">₹{editorPick.price.toLocaleString()}</div>
            <button
              onClick={() => window.location.href = `/product/${editorPick.id}`}
              className="px-6 py-3.5 bg-[#151412] hover:bg-[#A88755] text-[#EEE6DA] rounded-xl text-xs font-bold uppercase tracking-wider transition-colors"
            >
              EXPLORE PIECE →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
