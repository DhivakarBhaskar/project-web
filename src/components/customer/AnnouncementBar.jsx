import React from 'react';

export default function AnnouncementBar() {
  return (
    <div className="bg-[#12110F] text-[#EEE5D8] py-2 text-[11px] font-medium border-b border-[#2A2724] tracking-wide">
      <div className="max-w-[1440px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-[#A88957]">✦</span>
          <span>Free Express Shipping on Orders Above ₹2,999</span>
        </div>

        <div className="hidden md:flex items-center gap-6 text-[#A88957]">
          <span>New Season 2026 Collection</span>
          <span>|</span>
          <span className="text-[#EEE5D8]">Sustainable Choices, A Better Tomorrow</span>
        </div>

        <div className="flex items-center gap-4 text-[10px] text-[#A88957]">
          <span>INR (₹)</span>
          <span>Need Help?</span>
        </div>
      </div>
    </div>
  );
}
