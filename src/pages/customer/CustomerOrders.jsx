import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../utils/StoreContext';
import { Package, CheckCircle2, Eye } from 'lucide-react';

export default function CustomerOrders() {
  const { orders } = useStore();

  return (
    <div className="space-y-10 py-4 max-w-4xl mx-auto page-fade-enter">
      {/* Editorial Header (Section 18 Specification) */}
      <div className="border-b border-[#DDD4C8] pb-6 space-y-2 text-left">
        <span className="editorial-number">01 / PURCHASE HISTORY</span>
        <h1 className="font-serif-luxury text-4xl font-bold text-[#151412]">MY ORDERS</h1>
        <p className="text-xs text-[#706A62] italic">"Track your current orders and past purchase history."</p>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white border border-[#DDD4C8] rounded-3xl p-12 text-center space-y-4 max-w-lg mx-auto shadow-sm">
          <Package className="w-12 h-12 text-[#A88755] mx-auto stroke-[1.5]" />
          <div className="space-y-1">
            <h3 className="font-serif-luxury text-2xl font-bold text-[#151412]">Your first Veyora order is waiting</h3>
            <p className="text-xs text-[#706A62]">You have not placed any luxury orders yet.</p>
          </div>
          <Link
            to="/products"
            className="inline-block px-6 py-3 bg-[#151412] text-[#EEE6DA] rounded-xl text-xs font-bold uppercase tracking-wider"
          >
            Explore Catalog
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="bg-white border border-[#DDD4C8] rounded-2xl p-6 space-y-6 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#DDD4C8] pb-4 gap-4">
                <div>
                  <span className="editorial-number">ORDER #{order.id}</span>
                  <span className="text-xs text-[#706A62] block mt-0.5">Placed on {order.date}</span>
                </div>

                <div className="flex items-center gap-4">
                  <span className="px-3 py-1 rounded-full bg-[#EEE6DA] text-[#A88755] text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{order.status}</span>
                  </span>
                  <span className="font-serif-luxury font-bold text-xl text-[#151412]">₹{order.amount.toLocaleString()}</span>
                </div>
              </div>

              {/* Visual Status Progress Timeline (Section 18 Specification) */}
              <div className="space-y-2">
                <div className="flex justify-between text-[11px] font-bold text-[#706A62] uppercase tracking-wider">
                  <span className={order.status === 'Confirmed' ? 'text-[#A88755]' : ''}>1. Confirmed</span>
                  <span className={order.status === 'Processing' ? 'text-[#A88755]' : ''}>2. Processing</span>
                  <span className={order.status === 'Shipped' ? 'text-[#A88755]' : ''}>3. Shipped</span>
                  <span className={order.status === 'Delivered' ? 'text-[#A88755]' : ''}>4. Delivered</span>
                </div>
                <div className="w-full bg-[#EEE6DA] h-1.5 rounded-full overflow-hidden">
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

              {/* Items List */}
              <div className="space-y-3 pt-2">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <img
                      src={item.image || 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=200&q=80'}
                      alt={item.name}
                      className="w-12 h-16 object-cover rounded-lg border border-[#DDD4C8] bg-[#EEE6DA]"
                    />
                    <div className="flex-1">
                      <h4 className="font-serif-luxury font-bold text-sm text-[#151412]">{item.name}</h4>
                      <span className="text-xs text-[#706A62]">Quantity: {item.quantity}</span>
                    </div>
                    <span className="font-bold text-xs text-[#151412]">₹{(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex justify-end">
                <Link
                  to={`/orders/${order.id}`}
                  className="px-4 py-2 bg-[#F7F3EC] border border-[#DDD4C8] hover:border-[#151412] rounded-xl text-xs font-bold text-[#151412] flex items-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>VIEW DETAILS →</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
