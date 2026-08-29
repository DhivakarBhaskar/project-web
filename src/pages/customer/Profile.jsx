import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../../utils/StoreContext';
import { User, Package, Heart, Settings, LogOut, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';

export default function Profile() {
  const { user, orders, wishlist, logout } = useStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="space-y-10 py-4 max-w-5xl mx-auto page-fade-enter">
      {/* Header */}
      <div className="border-b border-[#DDD4C8] pb-6 space-y-2 text-left">
        <span className="editorial-number">01 / ACCOUNT CONCIERGE</span>
        <h1 className="font-serif-luxury text-4xl font-bold text-[#151412]">MY ACCOUNT</h1>
        <p className="text-xs text-[#706A62]">Welcome back, {user?.name || 'Alexander Veyora'}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Account Navigation Sidebar (Section 19 Specification) */}
        <div className="lg:col-span-4 bg-white border border-[#DDD4C8] rounded-2xl p-6 space-y-4 shadow-sm">
          <div className="flex items-center gap-4 border-b border-[#DDD4C8] pb-4">
            <div className="w-12 h-12 rounded-full bg-[#EEE6DA] flex items-center justify-center font-bold text-[#A88755]">
              {user?.name ? user.name.charAt(0) : 'A'}
            </div>
            <div>
              <h3 className="font-serif-luxury font-bold text-sm text-[#151412]">{user?.name || 'Alexander Veyora'}</h3>
              <span className="text-[11px] text-[#706A62]">{user?.email || 'alexander@veyora.com'}</span>
            </div>
          </div>

          <nav className="space-y-1 text-xs font-bold text-[#151412] uppercase tracking-wider">
            <Link
              to="/profile"
              className="flex items-center gap-3 p-3 rounded-xl bg-[#F7F3EC] text-[#A88755]"
            >
              <User className="w-4 h-4" />
              <span>Overview & Profile</span>
            </Link>

            <Link
              to="/orders"
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#F7F3EC] text-[#706A62] hover:text-[#151412] transition-colors"
            >
              <Package className="w-4 h-4" />
              <span>My Orders ({orders.length})</span>
            </Link>

            <Link
              to="/wishlist"
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#F7F3EC] text-[#706A62] hover:text-[#151412] transition-colors"
            >
              <Heart className="w-4 h-4" />
              <span>Saved Pieces ({wishlist.length})</span>
            </Link>

            <Link
              to="/profile/addresses"
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#F7F3EC] text-[#706A62] hover:text-[#151412] transition-colors"
            >
              <MapPin className="w-4 h-4" />
              <span>Saved Addresses</span>
            </Link>

            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-red-50 text-red-600 transition-colors text-left font-bold pt-4"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </nav>
        </div>

        {/* Right Column: Profile Overview Details */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-[#DDD4C8] rounded-2xl p-6 space-y-6 shadow-sm">
            <h3 className="font-serif-luxury text-xl font-bold text-[#151412] border-b border-[#DDD4C8] pb-3">
              PERSONAL DETAILS
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <span className="font-bold text-[#706A62] uppercase tracking-wider block">Full Name</span>
                <div className="p-3 bg-[#F7F3EC] border border-[#DDD4C8] rounded-xl text-[#151412] font-semibold">
                  {user?.name || 'Alexander Veyora'}
                </div>
              </div>

              <div className="space-y-1">
                <span className="font-bold text-[#706A62] uppercase tracking-wider block">Email Address</span>
                <div className="p-3 bg-[#F7F3EC] border border-[#DDD4C8] rounded-xl text-[#151412] font-semibold">
                  {user?.email || 'alexander@veyora.com'}
                </div>
              </div>

              <div className="space-y-1">
                <span className="font-bold text-[#706A62] uppercase tracking-wider block">Phone Number</span>
                <div className="p-3 bg-[#F7F3EC] border border-[#DDD4C8] rounded-xl text-[#151412] font-semibold">
                  +91 98765 43210
                </div>
              </div>

              <div className="space-y-1">
                <span className="font-bold text-[#706A62] uppercase tracking-wider block">Account Tier</span>
                <div className="p-3 bg-[#EEE6DA] border border-[#DDD4C8] rounded-xl text-[#A88755] font-bold uppercase tracking-wider">
                  Veyora Privilege Member
                </div>
              </div>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white border border-[#DDD4C8] p-6 rounded-2xl space-y-1 shadow-sm">
              <span className="editorial-number">ACTIVE ORDERS</span>
              <span className="font-serif-luxury text-3xl font-bold text-[#151412] block">{orders.length}</span>
            </div>

            <div className="bg-white border border-[#DDD4C8] p-6 rounded-2xl space-y-1 shadow-sm">
              <span className="editorial-number">SAVED ITEMS</span>
              <span className="font-serif-luxury text-3xl font-bold text-[#151412] block">{wishlist.length}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
