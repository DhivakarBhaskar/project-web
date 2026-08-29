import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Youtube, Linkedin, ArrowRight, Heart } from 'lucide-react';

export default function CustomerFooter() {
  return (
    <footer className="bg-[#12110F] text-[#EEE5D8] pt-16 pb-8 border-t border-[#2A2724]">
      <div className="max-w-[1440px] mx-auto px-6 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-[#2A2724]">
          {/* Brand Left */}
          <div className="md:col-span-4 space-y-4">
            <span className="font-serif-luxury text-3xl font-bold tracking-[0.2em] block text-white">
              VEYORA
            </span>
            <p className="text-xs text-[#9E9589] max-w-sm leading-relaxed">
              Modern essentials for a life well lived. Handcrafted luxury apparel, leather accessories, and fragrance curated with intention.
            </p>
          </div>

          {/* Nav Middle */}
          <div className="md:col-span-4 space-y-3">
            <h5 className="font-serif-luxury text-sm font-bold text-white uppercase tracking-wider">Navigation</h5>
            <ul className="grid grid-cols-2 gap-2 text-xs text-[#9E9589]">
              <li><Link to="/products" className="hover:text-[#A88957] transition-colors">Shop All</Link></li>
              <li><Link to="/category/women" className="hover:text-[#A88957] transition-colors">Women</Link></li>
              <li><Link to="/category/men" className="hover:text-[#A88957] transition-colors">Men</Link></li>
              <li><Link to="/category/accessories" className="hover:text-[#A88957] transition-colors">Accessories</Link></li>
              <li><Link to="/about" className="hover:text-[#A88957] transition-colors">About Us</Link></li>
              <li><Link to="/orders" className="hover:text-[#A88957] transition-colors">My Orders</Link></li>
            </ul>
          </div>

          {/* Newsletter Right */}
          <div className="md:col-span-4 space-y-3">
            <h5 className="font-serif-luxury text-sm font-bold text-white uppercase tracking-wider">Stay in the Loop</h5>
            <p className="text-xs text-[#9E9589]">Subscribe for private collection previews and editorial drops.</p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed to Veyora Newsletter!'); }} className="flex gap-2 pt-1">
              <input
                type="email"
                placeholder="Enter your email"
                required
                className="bg-[#1D1B18] border border-[#38332E] rounded-xl px-4 py-2.5 text-xs text-white placeholder-[#6F6961] focus:outline-none focus:border-[#A88957] flex-1"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="w-10 h-10 rounded-full bg-[#A88957] text-[#171513] flex items-center justify-center font-bold hover:bg-white transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9E9589]">
          <div>© 2026 Veyora Inc. All rights reserved.</div>
          <div className="flex items-center gap-1">
            <span>Crafted with intention</span>
            <Heart className="w-3.5 h-3.5 fill-[#A88957] text-[#A88957]" />
          </div>
          <div className="flex items-center gap-4 text-white">
            <Instagram className="w-4 h-4 hover:text-[#A88957] cursor-pointer" />
            <Youtube className="w-4 h-4 hover:text-[#A88957] cursor-pointer" />
            <Linkedin className="w-4 h-4 hover:text-[#A88957] cursor-pointer" />
          </div>
        </div>
      </div>
    </footer>
  );
}
