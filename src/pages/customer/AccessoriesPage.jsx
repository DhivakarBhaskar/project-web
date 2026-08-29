import React from 'react';
import ProductCard from '../../components/customer/ProductCard';
import { useStore } from '../../utils/StoreContext';

export default function AccessoriesPage() {
  const { products } = useStore();
  const accessoriesProducts = products.filter(
    (p) => p.category.toLowerCase() === 'accessories' || p.category.toLowerCase() === 'lifestyle'
  );

  return (
    <div className="space-y-8 py-4">
      {/* Category Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden h-72 border border-[#D8D0C5] flex items-center justify-center p-8 text-center text-white">
        <img
          src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1400&q=80"
          alt="Accessories Collection"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#171513]/60" />
        <div className="relative z-10 space-y-2">
          <span className="text-xs uppercase font-bold tracking-[0.25em] text-[#A88957]">LUXURY ACCENTS</span>
          <h1 className="font-serif-luxury text-5xl font-bold">ACCESSORIES</h1>
          <p className="text-sm text-[#EEE5D8]/90 max-w-md">The finer details. Watches, eyewear, wallets, and signature fragrances.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {accessoriesProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
