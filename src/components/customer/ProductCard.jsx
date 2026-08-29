import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star, Eye } from 'lucide-react';
import { useStore } from '../../utils/StoreContext';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  if (!product) return null;

  const isWishlisted = wishlist.some((item) => item.id === product.id);

  return (
    <div className="group luxury-card relative flex flex-col justify-between overflow-hidden bg-white">
      <div>
        {/* Product Photography Container */}
        <div className="relative aspect-[3/4] w-full bg-[#EEE5D8]/50 overflow-hidden">
          <img
            src={product.image || 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80'}
            alt={product.name}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          />

          {/* Badge */}
          {product.badge && (
            <span className="absolute top-3 left-3 bg-[#171513] text-[#EEE5D8] px-2.5 py-1 rounded text-[9px] font-bold uppercase tracking-wider">
              {product.badge}
            </span>
          )}

          {/* Wishlist Icon Button */}
          <button
            onClick={() => toggleWishlist(product)}
            aria-label="Toggle Wishlist"
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm border border-[#D8D0C5] flex items-center justify-center text-[#171513] hover:text-red-600 transition-colors shadow-sm"
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-600 text-red-600' : ''}`} />
          </button>

          {/* Quick Hover Overlay */}
          <div className="absolute inset-0 bg-[#171513]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-4 gap-2">
            <Link
              to={`/product/${product.id}`}
              className="w-full py-2.5 bg-white text-[#171513] font-semibold text-xs rounded-lg text-center hover:bg-[#EEE5D8] transition-colors shadow-md flex items-center justify-center gap-1.5"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>View Details</span>
            </Link>
          </div>
        </div>

        {/* Product Details & Typography */}
        <div className="p-4 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] text-[#6F6961]">
            <span className="uppercase tracking-wider font-medium">{product.category}</span>
            <div className="flex items-center gap-1 text-[#A88957]">
              <Star className="w-3 h-3 fill-[#A88957]" />
              <span className="font-semibold text-[#171513]">{product.rating || '4.9'}</span>
            </div>
          </div>

          <Link to={`/product/${product.id}`}>
            <h3 className="font-serif-luxury text-base font-bold text-[#171513] hover:text-[#A88957] transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>

          <div className="flex items-baseline gap-2 pt-1">
            <span className="text-sm font-bold text-[#171513]">₹{product.price.toLocaleString()}</span>
            {product.original_price && (
              <span className="text-xs text-[#6F6961] line-through">₹{product.original_price.toLocaleString()}</span>
            )}
          </div>
        </div>
      </div>

      {/* Add to Bag Action Button */}
      <div className="px-4 pb-4">
        <button
          onClick={() => addToCart(product)}
          className="w-full py-2.5 bg-[#171513] hover:bg-[#A88957] text-[#EEE5D8] rounded-lg font-medium text-xs tracking-wider uppercase transition-colors flex items-center justify-center gap-2"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>Add to Bag</span>
        </button>
      </div>
    </div>
  );
}
