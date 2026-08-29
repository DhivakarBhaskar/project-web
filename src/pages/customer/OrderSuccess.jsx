import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export default function OrderSuccess() {
  return (
    <div className="max-w-xl mx-auto py-20 px-8 text-center space-y-8 bg-white border border-[#DDD4C8] rounded-3xl shadow-sm my-8 page-fade-enter">
      <div className="w-20 h-20 rounded-full bg-[#EEE6DA] flex items-center justify-center mx-auto text-[#A88755]">
        <CheckCircle2 className="w-10 h-10 stroke-[1.5]" />
      </div>

      <div className="space-y-3">
        <span className="editorial-number">01 / ORDER CONFIRMED</span>
        <h1 className="font-serif-luxury text-4xl font-bold text-[#151412]">THANK YOU</h1>
        <p className="text-sm font-semibold text-[#151412]">Your Veyora order has been placed successfully.</p>
        <p className="text-xs text-[#706A62]">
          ORDER <span className="font-bold text-[#151412]">#VY-{Math.floor(1000 + Math.random() * 9000)}</span> • Estimated Delivery: 2–5 business days
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4 border-t border-[#DDD4C8]">
        <Link
          to="/orders"
          className="px-6 py-3.5 bg-[#151412] hover:bg-[#A88755] text-[#EEE6DA] rounded-xl font-bold text-xs uppercase tracking-[0.15em] transition-colors shadow-md"
        >
          VIEW ORDER STATUS
        </Link>
        <Link
          to="/products"
          className="px-6 py-3.5 bg-[#F7F3EC] border border-[#DDD4C8] hover:border-[#151412] text-[#151412] rounded-xl font-bold text-xs uppercase tracking-[0.15em] transition-colors"
        >
          CONTINUE SHOPPING
        </Link>
      </div>
    </div>
  );
}
