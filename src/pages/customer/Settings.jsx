import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../../utils/StoreContext';
import { Bell, ShieldCheck, LogOut } from 'lucide-react';

export default function Settings() {
  const { user, logout } = useStore();
  const navigate = useNavigate();
  const [orderUpdates, setOrderUpdates] = useState(true);
  const [newsletter, setNewsletter] = useState(true);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="space-y-10 py-4 max-w-3xl mx-auto page-fade-enter">
      <div className="border-b border-[#DDD4C8] pb-6 space-y-2 text-left">
        <span className="editorial-number">ACCOUNT CONCIERGE</span>
        <h1 className="font-serif-luxury text-4xl font-bold text-[#151412]">ACCOUNT SETTINGS</h1>
        <p className="text-xs text-[#706A62]">
          <Link to="/profile" className="hover:text-[#151412] underline">Profile</Link> / Settings
        </p>
      </div>

      <div className="bg-white border border-[#DDD4C8] rounded-2xl p-6 sm:p-8 space-y-8 shadow-sm">
        {/* Notification Preferences */}
        <div className="space-y-4">
          <h3 className="font-serif-luxury text-xl font-bold text-[#151412] border-b border-[#DDD4C8] pb-3 flex items-center gap-2">
            <Bell className="w-4 h-4 text-[#A88755]" />
            <span>Notification Preferences</span>
          </h3>
          <div className="space-y-3 text-xs">
            <label className="flex items-center gap-3 cursor-pointer text-[#151412] font-semibold">
              <input
                type="checkbox"
                checked={orderUpdates}
                onChange={(e) => setOrderUpdates(e.target.checked)}
                className="accent-[#A88755] w-4 h-4"
              />
              <span>Receive real-time email notifications regarding order shipments & tracking</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer text-[#151412] font-semibold">
              <input
                type="checkbox"
                checked={newsletter}
                onChange={(e) => setNewsletter(e.target.checked)}
                className="accent-[#A88755] w-4 h-4"
              />
              <span>Receive invitations to private seasonal collection drops</span>
            </label>
          </div>
        </div>

        {/* Security & Sessions */}
        <div className="space-y-4 pt-4 border-t border-[#DDD4C8]">
          <h3 className="font-serif-luxury text-xl font-bold text-[#151412] border-b border-[#DDD4C8] pb-3 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#A88755]" />
            <span>Session & Security Control</span>
          </h3>
          <p className="text-xs text-[#706A62]">
            Signed in as <span className="font-bold text-[#151412]">{user?.email || 'Veyora Client'}</span>. Sign out of your active browser session on this device.
          </p>
          <button
            onClick={handleLogout}
            className="px-6 py-3 bg-[#151412] hover:bg-red-700 text-[#EEE6DA] rounded-xl font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-colors shadow-md"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out of Account</span>
          </button>
        </div>
      </div>
    </div>
  );
}

