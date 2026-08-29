import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useStore } from '../../utils/StoreContext';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';

export default function Cart() {
  const navigate = useNavigate();
  const { cart, updateCartQuantity, removeFromCart } = useStore();

  const totalItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const delivery = subtotal > 2999 || subtotal === 0 ? 0 : 250;
  const total = subtotal + delivery;

  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto py-20 px-8 text-center space-y-6 bg-white border border-[#DDD4C8] rounded-3xl shadow-sm my-8 page-fade-enter">
        <div className="w-16 h-16 bg-[#EEE6DA] rounded-full flex items-center justify-center mx-auto text-[#A88755]">
          <ShoppingBag className="w-8 h-8 stroke-[1.5]" />
        </div>
        <div className="space-y-2">
          <h2 className="font-serif-luxury text-3xl font-bold text-[#151412]">YOUR BAG IS EMPTY</h2>
          <p className="text-xs text-[#706A62] italic max-w-sm mx-auto">"Good things are worth discovering."</p>
        </div>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#151412] hover:bg-[#A88755] text-[#EEE6DA] rounded-xl font-bold text-xs uppercase tracking-[0.15em] transition-colors shadow-md"
        >
          <span>EXPLORE COLLECTION</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-10 py-4 page-fade-enter">
      {/* Editorial Header (Section 15 Specification) */}
      <div className="border-b border-[#DDD4C8] pb-6 space-y-2 text-left flex flex-col sm:flex-row sm:items-end justify-between">
        <div>
          <span className="editorial-number">01 / CHECKOUT PREPARATION</span>
          <h1 className="font-serif-luxury text-4xl font-bold text-[#151412]">YOUR BAG</h1>
        </div>
        <span className="text-xs font-bold text-[#A88755] uppercase tracking-wider">
          {totalItemCount} {totalItemCount === 1 ? 'PIECE' : 'PIECES'} SELECTED
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Cart Items List */}
        <div className="lg:col-span-8 space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-[#DDD4C8] rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-6 shadow-sm"
            >
              <img
                src={item.product.image}
                alt={item.product.name}
                className="w-24 h-32 object-cover object-center rounded-xl border border-[#DDD4C8] bg-[#EEE6DA]"
              />

              <div className="flex-1 space-y-2 text-center sm:text-left w-full">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h3 className="font-serif-luxury text-lg font-bold text-[#151412]">{item.product.name}</h3>
                  <span className="font-bold text-sm text-[#151412]">₹{(item.product.price * item.quantity).toLocaleString()}</span>
                </div>

                <p className="text-xs text-[#706A62]">{item.product.category}</p>

                <div className="flex items-center justify-between pt-2">
                  {/* Quantity Controls */}
                  <div className="flex items-center border border-[#DDD4C8] rounded-lg bg-[#F7F3EC] overflow-hidden">
                    <button
                      onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                      className="px-3 py-1 text-[#151412] hover:bg-[#EEE6DA] font-bold text-xs"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="px-3 text-xs font-bold text-[#151412]">{item.quantity}</span>
                    <button
                      onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                      className="px-3 py-1 text-[#151412] hover:bg-[#EEE6DA] font-bold text-xs"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-xs text-red-600 hover:text-red-800 flex items-center gap-1 font-medium"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary Column */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-[#DDD4C8] rounded-2xl p-6 space-y-6 shadow-sm">
            <h3 className="font-serif-luxury text-xl font-bold text-[#151412] border-b border-[#DDD4C8] pb-3">
              SUMMARY
            </h3>

            <div className="space-y-3 text-xs text-[#706A62]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-[#151412]">₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Express Shipping</span>
                <span className="font-bold text-emerald-800">{delivery === 0 ? 'FREE' : `₹${delivery}`}</span>
              </div>
            </div>

            <div className="flex justify-between items-baseline pt-3 border-t border-[#DDD4C8]">
              <span className="font-bold text-sm text-[#151412]">Total Amount</span>
              <span className="font-serif-luxury text-2xl font-bold text-[#151412]">₹{total.toLocaleString()}</span>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full py-4 bg-[#151412] hover:bg-[#A88755] text-[#EEE6DA] rounded-xl font-bold text-xs uppercase tracking-[0.15em] flex items-center justify-center gap-2 transition-colors shadow-md"
            >
              <span>PROCEED TO CHECKOUT</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
