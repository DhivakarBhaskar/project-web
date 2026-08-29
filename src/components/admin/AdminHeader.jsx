import React from 'react';
import { useStore } from '../../utils/StoreContext';
import { ShieldCheck, Search, Bell } from 'lucide-react';

export default function AdminHeader() {
  const { user } = useStore();

  return (
    <header className="bg-white border-b border-[#DDD4C8] py-4 px-6 md:px-8 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-3">
        <span className="font-serif-luxury text-base font-bold tracking-wider text-[#151412]">
          VEYORA ADMINISTRATIVE CONSOLE
        </span>
        <span className="px-2.5 py-0.5 rounded-full bg-[#EEE6DA] text-[#A88755] text-[10px] font-bold uppercase tracking-wider">
          LIVE SYNC
        </span>
      </div>

      <div className="flex items-center gap-4 text-xs text-[#706A62]">
        <div className="hidden sm:flex items-center gap-2 bg-[#F7F3EC] border border-[#DDD4C8] rounded-xl px-3 py-1.5">
          <Search className="w-3.5 h-3.5 text-[#A88755]" />
          <span className="text-[11px] font-medium">Quick Metric Search</span>
        </div>

        <div className="flex items-center gap-3 border-l border-[#DDD4C8] pl-4">
          {user?.avatar ? (
            <img src={user.avatar} alt="Admin" className="w-7 h-7 rounded-full object-cover border border-[#A88755]" />
          ) : (
            <div className="w-7 h-7 rounded-full bg-[#151412] text-[#EEE6DA] font-bold text-xs flex items-center justify-center">
              A
            </div>
          )}
          <div className="hidden md:block text-left leading-tight">
            <span className="font-bold text-[#151412] block">{user?.name || 'Administrator'}</span>
            <span className="text-[10px] text-[#A88755] font-semibold">Super Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
}

