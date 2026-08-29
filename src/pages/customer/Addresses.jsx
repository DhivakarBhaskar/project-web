import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Plus, CheckCircle2, Trash2 } from 'lucide-react';
import { useStore } from '../../utils/StoreContext';

export default function Addresses() {
  const { user } = useStore();
  const [addresses, setAddresses] = useState([
    {
      id: 'addr-1',
      isDefault: true,
      name: user?.name || 'Alexander Veyora',
      street: '45 Luxury Avenue, Apt 4B',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001',
      phone: '+91 98765 43210'
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newAddr, setNewAddr] = useState({
    name: '',
    street: '',
    city: '',
    state: '',
    pincode: '',
    phone: ''
  });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newAddr.name || !newAddr.street) return;
    setAddresses([
      ...addresses,
      { ...newAddr, id: 'addr-' + Date.now(), isDefault: false }
    ]);
    setShowAddForm(false);
    setNewAddr({ name: '', street: '', city: '', state: '', pincode: '', phone: '' });
  };

  const removeAddress = (id) => {
    setAddresses(addresses.filter(a => a.id !== id));
  };

  return (
    <div className="space-y-10 py-4 max-w-4xl mx-auto page-fade-enter">
      <div className="border-b border-[#DDD4C8] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-left">
        <div>
          <span className="editorial-number">ACCOUNT CONCIERGE</span>
          <h1 className="font-serif-luxury text-4xl font-bold text-[#151412]">SAVED ADDRESSES</h1>
          <p className="text-xs text-[#706A62]">
            <Link to="/profile" className="hover:text-[#151412] underline">Profile</Link> / Addresses
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-5 py-2.5 bg-[#151412] hover:bg-[#A88755] text-[#EEE6DA] rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors shadow-md"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Address</span>
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleAdd} className="bg-white border border-[#DDD4C8] rounded-2xl p-6 space-y-4 shadow-sm text-xs">
          <h3 className="font-serif-luxury text-lg font-bold text-[#151412] border-b border-[#DDD4C8] pb-2">
            New Shipping Address
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Full Name"
              required
              value={newAddr.name}
              onChange={(e) => setNewAddr({ ...newAddr, name: e.target.value })}
              className="bg-[#F7F3EC] border border-[#DDD4C8] rounded-xl p-3 focus:outline-none focus:border-[#A88755]"
            />
            <input
              type="text"
              placeholder="Phone Number"
              required
              value={newAddr.phone}
              onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })}
              className="bg-[#F7F3EC] border border-[#DDD4C8] rounded-xl p-3 focus:outline-none focus:border-[#A88755]"
            />
            <input
              type="text"
              placeholder="Street Address"
              required
              className="sm:col-span-2 bg-[#F7F3EC] border border-[#DDD4C8] rounded-xl p-3 focus:outline-none focus:border-[#A88755]"
              value={newAddr.street}
              onChange={(e) => setNewAddr({ ...newAddr, street: e.target.value })}
            />
            <input
              type="text"
              placeholder="City"
              required
              value={newAddr.city}
              onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
              className="bg-[#F7F3EC] border border-[#DDD4C8] rounded-xl p-3 focus:outline-none focus:border-[#A88755]"
            />
            <input
              type="text"
              placeholder="State"
              required
              value={newAddr.state}
              onChange={(e) => setNewAddr({ ...newAddr, state: e.target.value })}
              className="bg-[#F7F3EC] border border-[#DDD4C8] rounded-xl p-3 focus:outline-none focus:border-[#A88755]"
            />
            <input
              type="text"
              placeholder="Pincode"
              required
              value={newAddr.pincode}
              onChange={(e) => setNewAddr({ ...newAddr, pincode: e.target.value })}
              className="bg-[#F7F3EC] border border-[#DDD4C8] rounded-xl p-3 focus:outline-none focus:border-[#A88755]"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-[#151412] text-[#EEE6DA] rounded-xl font-bold uppercase tracking-wider text-xs"
          >
            Save Address
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {addresses.map((addr) => (
          <div key={addr.id} className="bg-white border border-[#DDD4C8] rounded-2xl p-6 space-y-4 shadow-sm relative">
            <div className="flex items-center justify-between border-b border-[#DDD4C8] pb-3">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#A88755]" />
                <h3 className="font-serif-luxury font-bold text-base text-[#151412]">{addr.name}</h3>
              </div>
              {addr.isDefault && (
                <span className="px-2.5 py-1 rounded-full bg-[#EEE6DA] text-[#A88755] text-[10px] font-bold uppercase tracking-wider">
                  Default
                </span>
              )}
            </div>

            <div className="text-xs text-[#706A62] space-y-1">
              <p className="font-semibold text-[#151412]">{addr.street}</p>
              <p>{addr.city}, {addr.state} - {addr.pincode}</p>
              <p className="pt-1 text-[#151412]">Phone: {addr.phone}</p>
            </div>

            {!addr.isDefault && (
              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => removeAddress(addr.id)}
                  className="text-xs text-red-600 hover:text-red-800 font-bold flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove</span>
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

