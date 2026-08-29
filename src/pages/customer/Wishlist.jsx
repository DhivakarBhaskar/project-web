import React from 'react';
import ProductCard from '../../components/customer/ProductCard';
import { useStore } from '../../utils/StoreContext';
import { Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Wishlist() {
  const { wishlist } = useStore();

  return (
    <div className="space-y-12 py-4 page-fade-enter">
      {/* Editorial Header */}
      <div className="border-b border-[#DDD4C8] pb-6 space-y-2 text-left">
        <span className="editorial-number">01 / YOUR EDITS</span>
        <h1 className="font-serif-luxury text-4xl font-bold text-[#151412]">MY WISHLIST</h1>
        <p className="text-xs text-[#706A62] italic">"Pieces worth remembering."</p>
      </div>

      {wishlist.length === 0 ? (
        /* Section 8 Specification: Premium Editorial Empty State */
        <div className="max-w-xl mx-auto py-16 px-8 text-center space-y-6 bg-white border border-[#DDD4C8] rounded-3xl shadow-sm">
          <div className="w-16 h-16 rounded-full bg-[#EEE6DA] flex items-center justify-center mx-auto text-[#A88755]">
            <Heart className="w-7 h-7 stroke-[1.5]" />
          </div>

          <div className="space-y-2">
            <h3 className="font-serif-luxury text-2xl font-bold text-[#151412]">Your Edit is Waiting</h3>
            <p className="text-xs text-[#706A62] max-w-sm mx-auto leading-relaxed">
              Save pieces you love and return to them whenever you're ready to curate your everyday wardrobe.
            </p>
          </div>

          <div className="pt-2">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#151412] hover:bg-[#A88755] text-[#EEE6DA] rounded-xl font-bold text-xs uppercase tracking-[0.15em] transition-colors shadow-md"
            >
              <span>EXPLORE COLLECTION</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      ) : (
        /* Wishlist Items Grid */
        <div className="space-y-6">
          <span className="text-xs font-bold text-[#706A62] uppercase tracking-wider">
            {wishlist.length} {wishlist.length === 1 ? 'SAVED PIECE' : 'SAVED PIECES'}
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishlist.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
