import React from 'react';
import { useStore } from '../../utils/StoreContext';
import { TrendingUp, ShoppingBag, DollarSign, Users, Award } from 'lucide-react';

export default function Analytics() {
  const { orders, products } = useStore();

  const totalRevenue = orders.reduce((acc, o) => acc + o.amount, 0);
  const avgOrderValue = orders.length > 0 ? Math.round(totalRevenue / orders.length) : 0;

  return (
    <div className="space-y-8 py-2 page-fade-enter">
      <div className="border-b border-[#DDD4C8] pb-6 text-left">
        <span className="editorial-number">07 / BUSINESS INTELLIGENCE</span>
        <h1 className="font-serif-luxury text-3xl font-bold text-[#151412]">SALES & PERFORMANCE ANALYTICS</h1>
        <p className="text-xs text-[#706A62]">E-commerce conversion rates, average order values, and category revenue share</p>
      </div>

      {/* KPI Highlights Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="bg-white border border-[#DDD4C8] p-6 rounded-2xl space-y-2 shadow-sm">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#706A62]">Total Store Revenue</span>
          <span className="font-serif-luxury text-2xl font-bold text-[#151412] block">₹{totalRevenue.toLocaleString()}</span>
          <span className="text-[10px] font-bold text-emerald-800 flex items-center gap-1">
            <TrendingUp className="w-3 h-3 text-emerald-600" />
            <span>+18.4% vs last period</span>
          </span>
        </div>

        <div className="bg-white border border-[#DDD4C8] p-6 rounded-2xl space-y-2 shadow-sm">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#706A62]">Completed Transactions</span>
          <span className="font-serif-luxury text-2xl font-bold text-[#151412] block">{orders.length} orders</span>
          <span className="text-[10px] font-semibold text-[#706A62]">100% fulfillment rate</span>
        </div>

        <div className="bg-white border border-[#DDD4C8] p-6 rounded-2xl space-y-2 shadow-sm">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#706A62]">Average Order Value</span>
          <span className="font-serif-luxury text-2xl font-bold text-[#151412] block">₹{avgOrderValue.toLocaleString()}</span>
          <span className="text-[10px] font-semibold text-[#A88755]">Luxury cart standard</span>
        </div>

        <div className="bg-white border border-[#DDD4C8] p-6 rounded-2xl space-y-2 shadow-sm">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#706A62]">Active Store Catalog</span>
          <span className="font-serif-luxury text-2xl font-bold text-[#151412] block">{products.length} pieces</span>
          <span className="text-[10px] font-semibold text-emerald-800">100% In Stock</span>
        </div>
      </div>

      {/* Category Performance Breakdown Bars */}
      <div className="bg-white border border-[#DDD4C8] rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
        <h3 className="font-serif-luxury text-xl font-bold text-[#151412] border-b border-[#DDD4C8] pb-3">
          Category Revenue Distribution
        </h3>

        <div className="space-y-4 text-xs">
          <div className="space-y-1.5">
            <div className="flex justify-between font-bold text-[#151412]">
              <span>Women Collection (Handbags & Cashmere)</span>
              <span>42% (₹{Math.round(totalRevenue * 0.42).toLocaleString()})</span>
            </div>
            <div className="w-full bg-[#F7F3EC] h-2.5 rounded-full overflow-hidden">
              <div className="bg-[#151412] h-full rounded-full" style={{ width: '42%' }} />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between font-bold text-[#151412]">
              <span>Accessories (24k Watches & Sunglasses)</span>
              <span>35% (₹{Math.round(totalRevenue * 0.35).toLocaleString()})</span>
            </div>
            <div className="w-full bg-[#F7F3EC] h-2.5 rounded-full overflow-hidden">
              <div className="bg-[#A88755] h-full rounded-full" style={{ width: '35%' }} />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between font-bold text-[#151412]">
              <span>Men Collection (Leather Sneakers & Shirts)</span>
              <span>23% (₹{Math.round(totalRevenue * 0.23).toLocaleString()})</span>
            </div>
            <div className="w-full bg-[#F7F3EC] h-2.5 rounded-full overflow-hidden">
              <div className="bg-[#D8C7B2] h-full rounded-full" style={{ width: '23%' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

