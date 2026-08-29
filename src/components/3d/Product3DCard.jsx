import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Eye, Heart, Star } from 'lucide-react';

/**
 * Product3DCard component
 * Renders an e-commerce product card with dynamic 3D perspective rotation on cursor hover,
 * glassmorphic background, specular reflection, and quick-add actions.
 */
export default function Product3DCard({
  product = {
    id: '1',
    name: 'Veyora Cyber-Aura Hoodie',
    category: 'Men',
    price: 129.99,
    originalPrice: 159.99,
    rating: 4.9,
    reviewsCount: 128,
    imageEmoji: '🧥',
    badge: 'Popular',
  },
}) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    setRotate({
      x: -(y / rect.height) * 18,
      y: (x / rect.width) * 18,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative group w-full"
      style={{ perspective: '1000px' }}
    >
      <div
        className="w-full rounded-2xl bg-slate-900/60 border border-slate-800/80 p-5 flex flex-col justify-between overflow-hidden transition-all duration-200 ease-out backdrop-blur-xl group-hover:border-indigo-500/40 group-hover:shadow-[0_20px_40px_-15px_rgba(99,102,241,0.25)]"
        style={{
          transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) translateZ(${isHovered ? '15px' : '0px'})`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Top Header Badge & Wishlist Action */}
        <div className="flex items-center justify-between z-10">
          {product.badge ? (
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-md">
              {product.badge}
            </span>
          ) : (
            <span />
          )}

          <button
            aria-label="Add to Wishlist"
            className="w-8 h-8 rounded-full bg-slate-800/80 border border-slate-700/60 flex items-center justify-center text-slate-400 hover:text-red-400 hover:bg-slate-700/80 transition-colors"
          >
            <Heart className="w-4 h-4" />
          </button>
        </div>

        {/* 3D Visual Artwork Frame */}
        <div
          className="relative my-4 h-48 rounded-xl bg-slate-950/70 border border-slate-800/60 flex items-center justify-center overflow-hidden group-hover:bg-slate-950/90 transition-colors"
          style={{ transform: 'translateZ(30px)' }}
        >
          {/* Subtle Ambient Background Light */}
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600/10 via-transparent to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="text-6xl transform group-hover:scale-110 transition-transform duration-300 drop-shadow-[0_15px_25px_rgba(99,102,241,0.4)]">
            {product.imageEmoji || '📦'}
          </div>

          {/* Quick Actions Hover Overlay */}
          <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 flex items-center justify-center gap-3 transition-all duration-300">
            <Link
              to={`/product/${product.id}`}
              className="p-2.5 rounded-xl bg-slate-800 text-white hover:bg-slate-700 border border-slate-600 transition-transform transform hover:scale-105"
              title="Quick View"
            >
              <Eye className="w-4 h-4" />
            </Link>
            <button
              onClick={() => {
                alert(`Added ${product.name} to cart!`);
              }}
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs flex items-center gap-2 border border-indigo-400/40 shadow-lg shadow-indigo-600/30 transition-transform transform hover:scale-105"
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Bag
            </button>
          </div>
        </div>

        {/* Product Meta & Details */}
        <div className="space-y-2 z-10">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>{product.category}</span>
            <div className="flex items-center gap-1 text-amber-400 font-medium">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{product.rating}</span>
              <span className="text-slate-500">({product.reviewsCount})</span>
            </div>
          </div>

          <h4 className="text-sm font-bold text-slate-100 group-hover:text-cyan-300 transition-colors line-clamp-1">
            {product.name}
          </h4>

          <div className="flex items-baseline gap-2 pt-1">
            <span className="text-lg font-extrabold text-white">
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-slate-500 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
