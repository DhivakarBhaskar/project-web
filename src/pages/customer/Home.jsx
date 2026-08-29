import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import ProductCard from '../../components/customer/ProductCard';
import { useStore } from '../../utils/StoreContext';

export default function Home() {
  const { products } = useStore();
  const trendingProducts = products.slice(0, 4);

  return (
    <div className="space-y-24 pb-12">
      {/* LARGE EDITORIAL HERO SECTION (Section 9 Specification) */}
      <section className="relative rounded-3xl bg-[#EEE5D8]/40 border border-[#D8D0C5] p-8 lg:p-14 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column Text */}
          <div className="lg:col-span-6 space-y-8 text-left">
            <div className="inline-block text-[11px] font-semibold tracking-[0.25em] uppercase text-[#A88957]">
              TIMELESS / MODERN / YOU
            </div>

            <h1 className="font-serif-luxury text-5xl sm:text-6xl lg:text-7xl font-normal leading-[1.08] text-[#171513]">
              The Art of <br />
              <span className="italic text-[#A88957] font-semibold">Everyday Luxury</span>
            </h1>

            <p className="text-[#6F6961] text-sm sm:text-base leading-relaxed max-w-md">
              Curated pieces. Thoughtful design. A more beautiful way to live.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/products"
                className="px-8 py-4 bg-[#171513] hover:bg-[#A88957] text-[#EEE5D8] rounded-xl font-bold text-xs uppercase tracking-[0.15em] flex items-center gap-3 transition-colors shadow-lg"
              >
                <span>SHOP COLLECTION</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                onClick={() => alert("Veyora Brand Story: Crafting sustainable luxury fashion since 2026.")}
                className="px-6 py-4 bg-transparent border border-[#171513] text-[#171513] hover:border-[#A88957] hover:text-[#A88957] rounded-xl font-semibold text-xs tracking-wider transition-colors flex items-center gap-2"
              >
                <span className="w-4 h-4 rounded-full border border-current flex items-center justify-center text-[10px]">○</span>
                <span>WATCH OUR STORY</span>
              </button>
            </div>

            {/* Trust Metrics */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-[#D8D0C5] text-[#171513]">
              <div>
                <span className="font-serif-luxury text-2xl font-bold block">24K+</span>
                <span className="text-[11px] text-[#6F6961]">Happy Customers</span>
              </div>
              <div>
                <span className="font-serif-luxury text-2xl font-bold block">4.9/5</span>
                <span className="text-[11px] text-[#6F6961]">Customer Rating</span>
              </div>
              <div>
                <span className="font-serif-luxury text-2xl font-bold block">100%</span>
                <span className="text-[11px] text-[#6F6961]">Secure Payments</span>
              </div>
            </div>
          </div>

          {/* Right Column Realistic Luxury Photography Stage */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border border-[#D8D0C5]">
              <img
                src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=80"
                alt="Luxury Fashion Composition"
                className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-1000 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171513]/40 via-transparent to-transparent" />
              
              {/* Floating Product Highlight Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-xl border border-[#D8D0C5] flex items-center justify-between shadow-lg">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#A88957]">New Arrival</span>
                  <h4 className="font-serif-luxury font-bold text-sm text-[#171513]">Luna Leather Handbag</h4>
                </div>
                <span className="font-bold text-sm text-[#171513]">₹3,499</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY CARDS SECTION (Section 11 Specification) */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase font-bold tracking-[0.2em] text-[#A88957]">CURATED CATEGORIES</span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#171513]">Designed for Every Moment</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* WOMEN */}
          <Link
            to="/category/women"
            className="group relative h-96 rounded-2xl overflow-hidden shadow-md flex flex-col justify-end p-6 border border-[#D8D0C5]"
          >
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80"
              alt="Women Category"
              className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171513]/80 via-[#171513]/20 to-transparent" />
            <div className="relative z-10 space-y-2 text-white text-left">
              <h3 className="font-serif-luxury text-2xl font-bold">WOMEN</h3>
              <p className="text-xs text-[#EEE5D8]/90">Elegant. Bold. You.</p>
              <span className="inline-flex items-center gap-2 text-xs font-bold text-[#A88957] uppercase tracking-wider pt-1">
                <span>Shop Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>

          {/* MEN */}
          <Link
            to="/category/men"
            className="group relative h-96 rounded-2xl overflow-hidden shadow-md flex flex-col justify-end p-6 border border-[#D8D0C5]"
          >
            <img
              src="https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=800&q=80"
              alt="Men Category"
              className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171513]/80 via-[#171513]/20 to-transparent" />
            <div className="relative z-10 space-y-2 text-white text-left">
              <h3 className="font-serif-luxury text-2xl font-bold">MEN</h3>
              <p className="text-xs text-[#EEE5D8]/90">Style for every story.</p>
              <span className="inline-flex items-center gap-2 text-xs font-bold text-[#A88957] uppercase tracking-wider pt-1">
                <span>Shop Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>

          {/* ACCESSORIES */}
          <Link
            to="/category/accessories"
            className="group relative h-96 rounded-2xl overflow-hidden shadow-md flex flex-col justify-end p-6 border border-[#D8D0C5]"
          >
            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80"
              alt="Accessories Category"
              className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171513]/80 via-[#171513]/20 to-transparent" />
            <div className="relative z-10 space-y-2 text-white text-left">
              <h3 className="font-serif-luxury text-2xl font-bold">ACCESSORIES</h3>
              <p className="text-xs text-[#EEE5D8]/90">The finer details.</p>
              <span className="inline-flex items-center gap-2 text-xs font-bold text-[#A88957] uppercase tracking-wider pt-1">
                <span>Shop Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>

          {/* LIFESTYLE */}
          <Link
            to="/category/lifestyle"
            className="group relative h-96 rounded-2xl overflow-hidden shadow-md flex flex-col justify-end p-6 border border-[#D8D0C5]"
          >
            <img
              src="https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80"
              alt="Lifestyle Category"
              className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171513]/80 via-[#171513]/20 to-transparent" />
            <div className="relative z-10 space-y-2 text-white text-left">
              <h3 className="font-serif-luxury text-2xl font-bold">LIFESTYLE</h3>
              <p className="text-xs text-[#EEE5D8]/90">A more beautiful home.</p>
              <span className="inline-flex items-center gap-2 text-xs font-bold text-[#A88957] uppercase tracking-wider pt-1">
                <span>Shop Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* TRENDING PRODUCTS SECTION (Section 12 Specification) */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 border-b border-[#D8D0C5] pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A88957]">TRENDING NOW</span>
            <h2 className="font-serif-luxury text-3xl font-bold text-[#171513]">Our Most Loved</h2>
          </div>
          <Link to="/products" className="text-xs font-bold uppercase tracking-wider text-[#A88957] hover:text-[#171513] transition-colors flex items-center gap-1.5">
            <span>View All Products</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* SUSTAINABILITY / BRAND PROMISE CARD (Section 39 Specification) */}
      <section className="bg-[#EEE5D8] border border-[#D8D0C5] rounded-3xl p-8 lg:p-12 text-center space-y-6">
        <div className="max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#A88957]">BETTER CHOICES</span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#171513]">A Brighter Tomorrow</h2>
          <p className="text-sm text-[#6F6961] leading-relaxed italic">
            "Sustainable fashion. Thoughtful materials. A positive impact."
          </p>
          <div className="pt-2">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#171513] text-[#EEE5D8] rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#A88957] transition-colors"
            >
              <span>OUR PROMISE</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-[#D8D0C5] text-xs font-bold text-[#171513] uppercase tracking-wider">
          <div>SUSTAINABLE MATERIALS</div>
          <div>ETHICAL PRODUCTION</div>
          <div>GREENER FUTURE</div>
        </div>
      </section>

      {/* WHY VEYORA FEATURES STRIP (Section 40 Specification) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-6 border-y border-[#D8D0C5] text-[#171513]">
        <div className="flex items-center gap-4 p-4">
          <Truck className="w-6 h-6 text-[#A88957]" />
          <div>
            <h4 className="font-bold text-sm">Fast Delivery</h4>
            <p className="text-xs text-[#6F6961]">Complimentary shipping on orders above ₹2,999</p>
          </div>
        </div>
        <div className="flex items-center gap-4 p-4">
          <ShieldCheck className="w-6 h-6 text-[#A88957]" />
          <div>
            <h4 className="font-bold text-sm">Secure Checkout</h4>
            <p className="text-xs text-[#6F6961]">Protected multi-layer transaction safety</p>
          </div>
        </div>
        <div className="flex items-center gap-4 p-4">
          <RefreshCw className="w-6 h-6 text-[#A88957]" />
          <div>
            <h4 className="font-bold text-sm">Easy Returns</h4>
            <p className="text-xs text-[#6F6961]">30-day effortless return guarantee</p>
          </div>
        </div>
        <div className="flex items-center gap-4 p-4">
          <Star className="w-6 h-6 text-[#A88957]" />
          <div>
            <h4 className="font-bold text-sm">Quality Products</h4>
            <p className="text-xs text-[#6F6961]">Hand-curated premium luxury craftsmanship</p>
          </div>
        </div>
      </section>
    </div>
  );
}
