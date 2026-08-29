import React, { useState } from 'react';
import { useStore } from '../../utils/StoreContext';
import { Save, Shield, Globe, Lock } from 'lucide-react';

export default function AdminSettings() {
  const { showToast } = useStore();
  const [storeInfo, setStoreInfo] = useState({
    name: 'Veyora Storefront',
    email: 'concierge@veyora.com',
    currency: 'INR (₹)',
    fulfillmentRegion: 'India & International Express',
    autoStockAlert: true
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast('Storefront configurations saved successfully');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 py-2 page-fade-enter">
      <div className="border-b border-[#DDD4C8] pb-6 text-left">
        <span className="editorial-number">08 / SYSTEM CONFIGURATION</span>
        <h1 className="font-serif-luxury text-3xl font-bold text-[#151412]">ADMINISTRATIVE SETTINGS</h1>
        <p className="text-xs text-[#706A62]">Global store parameters, currency formatting, and fulfillment rules</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white border border-[#DDD4C8] rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
        <h3 className="font-serif-luxury text-xl font-bold text-[#151412] border-b border-[#DDD4C8] pb-3 flex items-center gap-2">
          <Globe className="w-4 h-4 text-[#A88755]" />
          <span>Global Storefront Parameters</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="space-y-1">
            <label className="font-bold text-[#151412]">Brand Name</label>
            <input
              type="text"
              required
              value={storeInfo.name}
              onChange={(e) => setStoreInfo({ ...storeInfo, name: e.target.value })}
              className="w-full bg-[#F7F3EC] border border-[#DDD4C8] rounded-xl p-3 text-xs focus:outline-none focus:border-[#A88755]"
            />
          </div>

          <div className="space-y-1">
            <label className="font-bold text-[#151412]">Concierge Support Email</label>
            <input
              type="email"
              required
              value={storeInfo.email}
              onChange={(e) => setStoreInfo({ ...storeInfo, email: e.target.value })}
              className="w-full bg-[#F7F3EC] border border-[#DDD4C8] rounded-xl p-3 text-xs focus:outline-none focus:border-[#A88755]"
            />
          </div>

          <div className="space-y-1">
            <label className="font-bold text-[#151412]">Primary Store Currency</label>
            <select
              value={storeInfo.currency}
              onChange={(e) => setStoreInfo({ ...storeInfo, currency: e.target.value })}
              className="w-full bg-[#F7F3EC] border border-[#DDD4C8] rounded-xl p-3 text-xs focus:outline-none focus:border-[#A88755]"
            >
              <option value="INR (₹)">Indian Rupee (₹ INR)</option>
              <option value="USD ($)">US Dollar ($ USD)</option>
              <option value="EUR (€)">Euro (€ EUR)</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="font-bold text-[#151412]">Fulfillment Scope</label>
            <input
              type="text"
              required
              value={storeInfo.fulfillmentRegion}
              onChange={(e) => setStoreInfo({ ...storeInfo, fulfillmentRegion: e.target.value })}
              className="w-full bg-[#F7F3EC] border border-[#DDD4C8] rounded-xl p-3 text-xs focus:outline-none focus:border-[#A88755]"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-[#DDD4C8] flex justify-end">
          <button
            type="submit"
            className="px-8 py-3.5 bg-[#151412] hover:bg-[#A88755] text-[#EEE6DA] rounded-xl font-bold text-xs uppercase tracking-[0.15em] transition-colors shadow-md flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Administrative Parameters</span>
          </button>
        </div>
      </form>
    </div>
  );
}

