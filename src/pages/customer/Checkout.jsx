import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../utils/StoreContext';
import { ShieldCheck, Lock, CheckCircle2 } from 'lucide-react';

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, placeOrder } = useStore();
  const [paymentMethod, setPaymentMethod] = useState('cod');

  const [formData, setFormData] = useState({
    name: 'Jane Doe',
    email: 'jane.doe@example.com',
    phone: '+91 98765 43210',
    street: '45 Luxury Avenue, Apt 4B',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400001',
  });

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const delivery = subtotal > 2999 || subtotal === 0 ? 0 : 250;
  const total = subtotal + delivery;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    const createdOrder = placeOrder(formData);
    if (createdOrder) {
      navigate('/order-success');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-md mx-auto py-20 text-center space-y-4 page-fade-enter">
        <h2 className="font-serif-luxury text-2xl font-bold">Your Bag is Empty</h2>
        <p className="text-xs text-[#706A62]">Please add items to your cart before proceeding to checkout.</p>
        <button
          onClick={() => navigate('/products')}
          className="px-6 py-2.5 bg-[#151412] text-[#EEE6DA] rounded-xl text-xs font-bold uppercase"
        >
          Browse Catalog
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-10 max-w-5xl mx-auto py-4 page-fade-enter">
      {/* Numbered Steps Header (Section 16 Specification) */}
      <div className="border-b border-[#DDD4C8] pb-6 space-y-2">
        <span className="editorial-number">01 CONTACT — 02 DELIVERY — 03 REVIEW</span>
        <h1 className="font-serif-luxury text-4xl font-bold text-[#151412]">CHECKOUT</h1>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Shipping Form */}
        <div className="lg:col-span-7 bg-white border border-[#DDD4C8] rounded-2xl p-6 space-y-6 shadow-sm">
          <h3 className="font-serif-luxury text-lg font-bold text-[#151412] border-b border-[#DDD4C8] pb-3 flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#A88755]" />
            01 / SHIPPING & BILLING ADDRESS
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1">
              <label className="font-bold text-[#151412]">Full Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-[#F7F3EC] border border-[#DDD4C8] rounded-xl p-3 text-xs focus:outline-none focus:border-[#A88755]"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-[#151412]">Phone Number</label>
              <input
                type="text"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-[#F7F3EC] border border-[#DDD4C8] rounded-xl p-3 text-xs focus:outline-none focus:border-[#A88755]"
              />
            </div>

            <div className="sm:col-span-2 space-y-1">
              <label className="font-bold text-[#151412]">Street Address</label>
              <input
                type="text"
                required
                value={formData.street}
                onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                className="w-full bg-[#F7F3EC] border border-[#DDD4C8] rounded-xl p-3 text-xs focus:outline-none focus:border-[#A88755]"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-[#151412]">City</label>
              <input
                type="text"
                required
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="w-full bg-[#F7F3EC] border border-[#DDD4C8] rounded-xl p-3 text-xs focus:outline-none focus:border-[#A88755]"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-[#151412]">State</label>
              <input
                type="text"
                required
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                className="w-full bg-[#F7F3EC] border border-[#DDD4C8] rounded-xl p-3 text-xs focus:outline-none focus:border-[#A88755]"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-[#151412]">Pincode</label>
              <input
                type="text"
                required
                value={formData.pincode}
                onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                className="w-full bg-[#F7F3EC] border border-[#DDD4C8] rounded-xl p-3 text-xs focus:outline-none focus:border-[#A88755]"
              />
            </div>
          </div>
        </div>

        {/* Order Summary & Payment Selection */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-[#DDD4C8] rounded-2xl p-6 space-y-4 shadow-sm">
            <h3 className="font-serif-luxury text-lg font-bold text-[#151412]">02 / PAYMENT METHOD</h3>

            <div className="space-y-2">
              <label
                className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer text-xs transition-all ${
                  paymentMethod === 'cod'
                    ? 'bg-[#EEE6DA] border-[#A88755] text-[#151412] font-bold'
                    : 'bg-[#F7F3EC] border-[#DDD4C8] text-[#706A62]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                    className="accent-[#A88755]"
                  />
                  <span>Cash on Delivery (COD)</span>
                </div>
                {paymentMethod === 'cod' && <CheckCircle2 className="w-4 h-4 text-[#A88755]" />}
              </label>

              <label
                className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer text-xs transition-all ${
                  paymentMethod === 'upi'
                    ? 'bg-[#EEE6DA] border-[#A88755] text-[#151412] font-bold'
                    : 'bg-[#F7F3EC] border-[#DDD4C8] text-[#706A62]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'upi'}
                    onChange={() => setPaymentMethod('upi')}
                    className="accent-[#A88755]"
                  />
                  <span>UPI Payment (GPay / PhonePe)</span>
                </div>
                {paymentMethod === 'upi' && <CheckCircle2 className="w-4 h-4 text-[#A88755]" />}
              </label>
            </div>
          </div>

          <div className="bg-white border border-[#DDD4C8] rounded-2xl p-6 space-y-4 shadow-sm">
            <h3 className="font-serif-luxury text-lg font-bold text-[#151412]">03 / ORDER SUMMARY</h3>

            <div className="space-y-2 text-xs text-[#706A62] border-b border-[#DDD4C8] pb-4">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center text-[#151412]">
                  <span className="line-clamp-1">{item.product.name} × {item.quantity}</span>
                  <span className="font-bold">₹{(item.product.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-baseline pt-2">
              <span className="font-bold text-sm text-[#151412]">Total Amount</span>
              <span className="font-serif-luxury text-2xl font-bold text-[#151412]">₹{total.toLocaleString()}</span>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-[#151412] hover:bg-[#A88755] text-[#EEE6DA] rounded-xl font-bold text-xs uppercase tracking-[0.15em] transition-colors shadow-md"
            >
              PLACE ORDER
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
