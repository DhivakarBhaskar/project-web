import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../utils/StoreContext';
import { Package, Eye, Calendar } from 'lucide-react';

export default function Orders() {
  const { orders, updateOrderStatus } = useStore();

  return (
    <div className="space-y-8 py-2 page-fade-enter">
      <div className="border-b border-[#DDD4C8] pb-6 text-left">
        <span className="editorial-number">02 / ORDER FULFILLMENT</span>
        <h1 className="font-serif-luxury text-3xl font-bold text-[#151412]">CUSTOMER ORDERS MANAGEMENT</h1>
        <p className="text-xs text-[#706A62]">Track transactions and update fulfillment status in real-time</p>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white border border-[#DDD4C8] rounded-2xl p-12 text-center space-y-4 max-w-md mx-auto shadow-sm">
          <Package className="w-12 h-12 text-[#A88755] mx-auto stroke-[1.5]" />
          <h3 className="font-serif-luxury text-xl font-bold text-[#151412]">No Orders Recorded</h3>
          <p className="text-xs text-[#706A62]">Customer purchase orders will appear here automatically.</p>
        </div>
      ) : (
        <div className="bg-white border border-[#DDD4C8] rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#F7F3EC] border-b border-[#DDD4C8] text-[#706A62] uppercase tracking-wider font-bold">
                  <th className="py-3.5 px-4">Order Ref</th>
                  <th className="py-3.5 px-4">Date</th>
                  <th className="py-3.5 px-4">Customer Name & Contact</th>
                  <th className="py-3.5 px-4">Purchased Items</th>
                  <th className="py-3.5 px-4">Total Amount</th>
                  <th className="py-3.5 px-4">Status Selector</th>
                  <th className="py-3.5 px-4 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDD4C8] text-[#151412]">
                {orders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-[#F7F3EC]/50 transition-colors">
                    <td className="py-4 px-4 font-bold text-[#151412]">#{ord.id}</td>
                    <td className="py-4 px-4 text-[#706A62]">{ord.date}</td>
                    <td className="py-4 px-4">
                      <span className="font-semibold block text-[#151412]">{ord.shippingAddress?.name || 'Veyora Client'}</span>
                      <span className="text-[10px] text-[#706A62]">{ord.shippingAddress?.city || 'India'}</span>
                    </td>
                    <td className="py-4 px-4 font-medium">
                      {ord.items ? `${ord.items.length} ${ord.items.length === 1 ? 'item' : 'items'}` : '1 item'}
                    </td>
                    <td className="py-4 px-4 font-bold text-[#151412]">₹{ord.amount.toLocaleString()}</td>
                    <td className="py-4 px-4">
                      <select
                        value={ord.status}
                        onChange={(e) => updateOrderStatus(ord.id, e.target.value)}
                        className="bg-[#F7F3EC] border border-[#DDD4C8] rounded-xl px-3 py-1.5 text-xs font-bold text-[#151412] focus:outline-none focus:border-[#A88755]"
                      >
                        <option value="Confirmed">Confirmed</option>
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <Link
                        to={`/admin/orders/${ord.id}`}
                        className="inline-flex items-center gap-1 p-2 text-[#706A62] hover:text-[#151412] hover:bg-[#F7F3EC] rounded-lg transition-colors font-semibold text-[11px]"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#A88755]" />
                        <span>Inspect</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

