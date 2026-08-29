import React from 'react';
import { FolderTree, ArrowRight } from 'lucide-react';

export default function Categories() {
  const categories = [
    { name: 'Women', slug: 'women', itemsCount: 4, desc: 'Full-grain Italian handbags, cashmere knits, and silk accents.' },
    { name: 'Men', slug: 'men', itemsCount: 3, desc: 'Hand-stitched leather sneakers, linen overshirts, and tailored outerwear.' },
    { name: 'Accessories', slug: 'accessories', itemsCount: 5, desc: '24k gold watches, Japanese acetate sunglasses, and RFID cardholders.' },
    { name: 'Lifestyle', slug: 'lifestyle', itemsCount: 2, desc: 'Signature fragrances, amber perfumes, and luxury home accents.' },
  ];

  return (
    <div className="space-y-8 py-2 page-fade-enter">
      <div className="border-b border-[#DDD4C8] pb-6 text-left">
        <span className="editorial-number">03 / CATALOG TAXONOMY</span>
        <h1 className="font-serif-luxury text-3xl font-bold text-[#151412]">CATEGORIES MANAGEMENT</h1>
        <p className="text-xs text-[#706A62]">Active collection classifications and customer navigation groupings</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories.map((cat, idx) => (
          <div key={cat.slug} className="bg-white border border-[#DDD4C8] rounded-2xl p-6 space-y-4 shadow-sm relative">
            <div className="flex items-center justify-between border-b border-[#DDD4C8] pb-3">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-[#A88755]">0{idx + 1}</span>
                <h3 className="font-serif-luxury text-xl font-bold text-[#151412]">{cat.name}</h3>
              </div>
              <span className="px-3 py-1 bg-[#EEE6DA] text-[#A88755] text-[10px] font-bold uppercase tracking-wider rounded-full">
                {cat.itemsCount} Active Items
              </span>
            </div>

            <p className="text-xs text-[#706A62] leading-relaxed">{cat.desc}</p>

            <div className="pt-2 flex items-center justify-between text-xs font-bold text-[#151412]">
              <span>Slug: /category/{cat.slug}</span>
              <span className="text-[#A88755] flex items-center gap-1">
                <span>ACTIVE</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

