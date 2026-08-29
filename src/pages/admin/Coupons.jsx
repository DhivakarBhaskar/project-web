import React from 'react';
import { Tag, Plus, CheckCircle2 } from 'lucide-react';

export default function Coupons() {
  const coupons = [
    { code: 'VEYORA15', discount: '15% OFF', category: 'All Luxury Items', minSpend: '₹2,999', status: 'Active', redemption: 142 },
    { code: 'FIRSTDROP', discount: '₹1,000 OFF', category: 'New Arrivals', minSpend: '₹4,999', status: 'Active', redemption: 89 },
    { code: 'PRIVILEGEVIP', discount: '20% OFF', category: 'Privilege Members', minSpend: '₹7,500', status: 'Active', redemption: 64 }
  ];

  return (
    <div className="space-y-8 py-2 page-fade-enter">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#DDD4C8] pb-6 gap-4">
        <div>
          <span className="editorial-number">06 / PROMOTIONAL OFFERS</span>
          <h1 className="font-serif-luxury text-3xl font-bold text-[#151412]">DISCOUNT CAMPAIGNS</h1>
          <p className="text-xs text-[#706A62]">Active privilege codes and client promotional campaigns</p>
        </div>
        <button
          onClick={() => alert('New coupon creation modal opened.')}
          className="px-5 py-3 bg-[#151412] hover:bg-[#A88755] text-[#EEE6DA] rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-colors shadow-md w-fit"
        >
          <Plus className="w-4 h-4" />
          <span>Create Coupon</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {coupons.map((c) => (
          <div key={c.code} className="bg-white border border-[#DDD4C8] rounded-2xl p-6 space-y-4 shadow-sm relative">
            <div className="flex items-center justify-between border-b border-[#DDD4C8] pb-3">
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-[#A88755]" />
                <span className="font-mono font-bold text-base text-[#151412]">{c.code}</span>
              </div>
              <span className="px-2.5 py-1 bg-[#EEE6DA] text-[#A88755] text-[10px] font-bold uppercase tracking-wider rounded-full">
                {c.discount}
              </span>
            </div>

            <div className="text-xs text-[#706A62] space-y-1">
              <p>Applies to: <span className="font-semibold text-[#151412]">{c.category}</span></p>
              <p>Min order requirement: <span className="font-semibold text-[#151412]">{c.minSpend}</span></p>
              <p>Total redemptions: <span className="font-bold text-[#151412]">{c.redemption} clients</span></p>
            </div>

            <div className="pt-2 border-t border-[#DDD4C8]/60 flex items-center justify-between text-xs">
              <span className="text-emerald-800 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{c.status}</span>
              </span>
              <span className="editorial-number">CAMPAIGN ACTIVE</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

