import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useStore } from '../../utils/StoreContext';
import { Star, ShieldCheck, Heart, ShoppingBag, Truck, ChevronDown, ChevronUp } from 'lucide-react';
import ProductCard from '../../components/customer/ProductCard';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, toggleWishlist, wishlist } = useStore();

  const product = products.find((p) => p.id === id) || products[0];
  const [selectedSize, setSelectedSize] = useState(product?.sizes ? product.sizes[0] : 'Standard');
  const [selectedColor, setSelectedColor] = useState(product?.colors ? product.colors[0] : 'Default');
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState('details');

  if (!product) return null;

  const isWishlisted = wishlist.some((item) => item.id === product.id);
  const relatedProducts = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4);

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedColor, selectedSize);
    navigate('/checkout');
  };

  return (
    <div className="space-y-16 py-4 page-fade-enter">
      {/* Editorial Breadcrumb & Category Number */}
      <div className="flex items-center justify-between border-b border-[#DDD4C8] pb-4">
        <div className="text-xs text-[#706A62] flex items-center gap-2">
          <Link to="/" className="hover:text-[#151412]">HOME</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-[#151412]">CATALOG</Link>
          <span>/</span>
          <span className="text-[#151412] font-semibold">{product.name}</span>
        </div>
        <span className="editorial-number">01 / {product.category.toUpperCase()}</span>
      </div>

      {/* Split Editorial Layout (Section 14 Specification) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* LEFT: Large Gallery Image */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-[3/4] rounded-3xl overflow-hidden bg-white border border-[#DDD4C8] shadow-sm">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
            />
            {product.badge && (
              <span className="absolute top-4 left-4 bg-[#151412] text-[#EEE6DA] px-3 py-1 rounded text-xs font-bold uppercase tracking-wider">
                {product.badge}
              </span>
            )}
          </div>
        </div>

        {/* RIGHT: Specs, Controls & Accordions */}
        <div className="lg:col-span-6 space-y-8 text-left">
          <div className="space-y-3 border-b border-[#DDD4C8] pb-6">
            <span className="editorial-number">{product.category}</span>
            <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#151412]">{product.name}</h1>

            <div className="flex items-center gap-4 pt-1">
              <div className="flex items-center gap-1 text-[#A88755]">
                <Star className="w-4 h-4 fill-[#A88755]" />
                <span className="font-bold text-sm text-[#151412]">{product.rating}</span>
                <span className="text-xs text-[#706A62]">({product.reviews_count || 128} reviews)</span>
              </div>
              <span className="text-xs text-[#706A62]">|</span>
              <span className="text-xs font-semibold text-emerald-800 bg-emerald-100/80 px-3 py-1 rounded-full">
                In Stock: {product.stock} available
              </span>
            </div>

            <div className="flex items-baseline gap-3 pt-2">
              <span className="text-3xl font-extrabold text-[#151412]">₹{product.price.toLocaleString()}</span>
              {product.original_price && (
                <span className="text-base text-[#706A62] line-through">₹{product.original_price.toLocaleString()}</span>
              )}
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#706A62] leading-relaxed">
            {product.description}
          </p>

          {/* Color Selection */}
          {product.colors && product.colors.length > 0 && (
            <div className="space-y-2">
              <span className="text-xs font-bold text-[#151412] uppercase tracking-wider">Color</span>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 border rounded-xl text-xs font-medium transition-all ${
                      selectedColor === color
                        ? 'border-[#151412] bg-[#151412] text-[#EEE6DA]'
                        : 'border-[#DDD4C8] bg-white text-[#151412] hover:border-[#A88755]'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size Selection */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="space-y-2">
              <span className="text-xs font-bold text-[#151412] uppercase tracking-wider">Size</span>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border rounded-xl text-xs font-medium transition-all ${
                      selectedSize === size
                        ? 'border-[#151412] bg-[#151412] text-[#EEE6DA]'
                        : 'border-[#DDD4C8] bg-white text-[#151412] hover:border-[#A88755]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity Counter */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-[#151412] uppercase tracking-wider">Quantity</span>
            <div className="flex items-center border border-[#DDD4C8] rounded-xl bg-white w-fit overflow-hidden">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-2 text-[#151412] hover:bg-[#EEE6DA] font-bold"
              >
                -
              </button>
              <span className="px-4 text-xs font-bold text-[#151412]">{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                className="px-4 py-2 text-[#151412] hover:bg-[#EEE6DA] font-bold"
              >
                +
              </button>
            </div>
          </div>

          {/* Action Triggers */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button
              onClick={() => addToCart(product, quantity, selectedColor, selectedSize)}
              className="flex-1 py-4 bg-[#151412] hover:bg-[#A88755] text-[#EEE6DA] rounded-xl font-bold text-xs uppercase tracking-[0.15em] flex items-center justify-center gap-2 transition-colors shadow-md"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>ADD TO BAG</span>
            </button>
            <button
              onClick={handleBuyNow}
              className="flex-1 py-4 bg-[#A88755] hover:bg-[#151412] text-white rounded-xl font-bold text-xs uppercase tracking-[0.15em] transition-colors shadow-md"
            >
              BUY NOW
            </button>
            <button
              onClick={() => toggleWishlist(product)}
              aria-label="Wishlist"
              className="p-4 border border-[#DDD4C8] rounded-xl hover:border-[#151412] flex items-center justify-center text-[#151412]"
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-red-600 text-red-600' : ''}`} />
            </button>
          </div>

          {/* Accordion Sections (Section 14 Specification) */}
          <div className="border-t border-[#DDD4C8] divide-y divide-[#DDD4C8] pt-4">
            <div className="py-3">
              <button
                onClick={() => setOpenAccordion(openAccordion === 'details' ? '' : 'details')}
                className="w-full flex justify-between items-center text-xs font-bold text-[#151412] uppercase tracking-wider"
              >
                <span>Product Specifications & Details</span>
                {openAccordion === 'details' ? <ChevronUp className="w-4 h-4 text-[#A88755]" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {openAccordion === 'details' && (
                <p className="text-xs text-[#706A62] pt-2 leading-relaxed">
                  Crafted with premium materials. Hand-finished stitching, durable luxury hardware, and sustainable ethical production.
                </p>
              )}
            </div>

            <div className="py-3">
              <button
                onClick={() => setOpenAccordion(openAccordion === 'shipping' ? '' : 'shipping')}
                className="w-full flex justify-between items-center text-xs font-bold text-[#151412] uppercase tracking-wider"
              >
                <span>Shipping & Delivery Policy</span>
                {openAccordion === 'shipping' ? <ChevronUp className="w-4 h-4 text-[#A88755]" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {openAccordion === 'shipping' && (
                <p className="text-xs text-[#706A62] pt-2 leading-relaxed">
                  Complimentary express shipping across India on orders over ₹2,999. Dispatched within 24 hours.
                </p>
              )}
            </div>

            <div className="py-3">
              <button
                onClick={() => setOpenAccordion(openAccordion === 'returns' ? '' : 'returns')}
                className="w-full flex justify-between items-center text-xs font-bold text-[#151412] uppercase tracking-wider"
              >
                <span>Returns & Exchanges</span>
                {openAccordion === 'returns' ? <ChevronUp className="w-4 h-4 text-[#A88755]" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {openAccordion === 'returns' && (
                <p className="text-xs text-[#706A62] pt-2 leading-relaxed">
                  30-day effortless return & exchange window. Items must remain unwashed in original packaging.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* YOU MAY ALSO LIKE Section */}
      {relatedProducts.length > 0 && (
        <div className="space-y-6 pt-12 border-t border-[#DDD4C8]">
          <div className="flex items-center justify-between">
            <h3 className="font-serif-luxury text-2xl font-bold text-[#151412]">YOU MAY ALSO LIKE</h3>
            <span className="editorial-number">RECOMMENDED</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
