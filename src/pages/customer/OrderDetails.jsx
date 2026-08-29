import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useStore } from '../../utils/StoreContext';
import { ArrowLeft, CheckCircle2, MapPin, Package, Calendar, ShieldCheck } from 'lucide-react';

export default function OrderDetails() {
  const { id } = useParams();
  const { orders } = useStore();

  const order = orders.find((o) => o.id === id || o.id === `VY-${id}`);

  if (!order) {
    return (
      <div className="max-w-md mx-auto py-16 text-center space-y-4 page-fade-enter">
        <Package className="w-12 h-12 text-[#A88755] mx-auto stroke-[1.5]" />
        <h2 className="font-serif-luxury text-2xl font-bold text-[#151412]">Order Not Found</h2>
        <p className="text-xs text-[#706A62]">No purchase order exists with reference #{id}.</p>
        <Link
          to="/orders"
          className="inline-block px-6 py-2.5 bg-[#151412] text-[#EEE6DA] rounded-xl text-xs font-bold uppercase tracking-wider"
        >
          Return to My Orders
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-10 py-4 max-w-4xl mx-auto page-fade-enter">
      {/* Header & Back Button */}
      <div className="space-y-4">
        <Link
          to="/orders"
          className="text-xs font-bold text-[#706A62] hover:text-[#151412] inline-flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Purchase History</span>
        </Link>

        <div className="border-b border-[#DDD4C8] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="editorial-number">ORDER REFERENCE</span>
            <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#151412]">ORDER #{order.id}</h1>
            <span className="text-xs text-[#706A62] flex items-center gap-1.5 mt-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>Placed on {order.date}</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="px-4 py-1.5 rounded-full bg-[#EEE6DA] text-[#A88755] text-xs font-bold uppercase tracking-wider flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>{order.status}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Visual Timeline Tracker */}
      <div className="bg-white border border-[#DDD4C8] rounded-2xl p-6 space-y-4 shadow-sm">
        <h3 className="font-serif-luxury text-lg font-bold text-[#151412] border-b border-[#DDD4C8] pb-3">
          Fulfillment Timeline
        </h3>
        <div className="space-y-2">
          <div className="flex justify-between text-[11px] font-bold text-[#706A62] uppercase tracking-wider">
            <span className={order.status === 'Confirmed' ? 'text-[#A88755]' : ''}>1. Confirmed</span>
            <span className={order.status === 'Processing' ? 'text-[#A88755]' : ''}>2. Processing</span>
            <span className={order.status === 'Shipped' ? 'text-[#A88755]' : ''}>3. Shipped</span>
            <span className={order.status === 'Delivered' ? 'text-[#A88755]' : ''}>4. Delivered</span>
          </div>
          <div className="w-full bg-[#EEE6DA] h-2 rounded-full overflow-hidden">
            <div
              className="bg-[#A88755] h-full transition-all duration-500"
              style={{
                width:
                  order.status === 'Confirmed'
                    ? '25%'
                    : order.status === 'Processing'
                    ? '50%'
                    : order.status === 'Shipped'
                    ? '75%'
                    : '100%',
              }}
            />
          </div>
        </div>
      </div>

      {/* 2-Column Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Itemized List */}
        <div className="lg:col-span-8 bg-white border border-[#DDD4C8] rounded-2xl p-6 space-y-6 shadow-sm">
          <h3 className="font-serif-luxury text-lg font-bold text-[#151412] border-b border-[#DDD4C8] pb-3">
            Ordered Items ({order.items ? order.items.length : 1})
          </h3>

          <div className="divide-y divide-[#DDD4C8]">
            {order.items && order.items.map((item, idx) => (
              <div key={idx} className="py-4 flex items-center gap-4 first:pt-0 last:pb-0">
                <img
                  src={item.image || 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=200&q=80'}
                  alt={item.name}
                  className="w-16 h-20 object-cover rounded-xl border border-[#DDD4C8] bg-[#EEE6DA]"
                />
                <div className="flex-1 space-y-1">
                  <h4 className="font-serif-luxury font-bold text-base text-[#151412]">{item.name}</h4>
                  <span className="text-xs text-[#706A62]">Quantity: {item.quantity}</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-sm text-[#151412] block">₹{(item.price * item.quantity).toLocaleString()}</span>
                  <span className="text-[11px] text-[#706A62]">₹{item.price.toLocaleString()} each</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Shipping Address & Summary */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-[#DDD4C8] rounded-2xl p-6 space-y-4 shadow-sm">
            <h3 className="font-serif-luxury text-lg font-bold text-[#151412] border-b border-[#DDD4C8] pb-3 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#A88755]" />
              <span>Delivery Address</span>
            </h3>

            {order.shippingAddress ? (
              <div className="text-xs text-[#706A62] space-y-1">
                <span className="font-bold text-[#151412] block">{order.shippingAddress.name}</span>
                <p>{order.shippingAddress.street}</p>
                <p>{order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}</p>
              </div>
            ) : (
              <p className="text-xs text-[#706A62]">Standard Delivery Address</p>
            )}
          </div>

          <div className="bg-white border border-[#DDD4C8] rounded-2xl p-6 space-y-4 shadow-sm">
            <h3 className="font-serif-luxury text-lg font-bold text-[#151412] border-b border-[#DDD4C8] pb-3">
              Payment Summary
            </h3>

            <div className="space-y-2 text-xs text-[#706A62]">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="font-bold text-[#151412]">₹{order.amount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-bold text-emerald-800">FREE</span>
              </div>
            </div>

            <div className="flex justify-between items-baseline pt-3 border-t border-[#DDD4C8]">
              <span className="font-bold text-xs text-[#151412]">Total Paid</span>
              <span className="font-serif-luxury text-xl font-bold text-[#151412]">₹{order.amount.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

