import React from 'react';
import { useStore } from '../../utils/StoreContext';
import { Layers, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function Inventory() {
  const { products } = useStore();

  return (
    <div className="space-y-8 py-2 page-fade-enter">
      <div className="border-b border-[#DDD4C8] pb-6 text-left">
        <span className="editorial-number">05 / WAREHOUSE STOCK</span>
        <h1 className="font-serif-luxury text-3xl font-bold text-[#151412]">INVENTORY LOGS</h1>
        <p className="text-xs text-[#706A62]">Real-time stock monitoring and warehouse replenishment signals</p>
      </div>

      <div className="bg-white border border-[#DDD4C8] rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#F7F3EC] border-b border-[#DDD4C8] text-[#706A62] uppercase tracking-wider font-bold">
                <th className="py-3.5 px-4">Item Name</th>
                <th className="py-3.5 px-4">SKU Code</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Units Remaining</th>
                <th className="py-3.5 px-4">Stock Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DDD4C8] text-[#151412]">
              {products.map((prod) => (
                <tr key={prod.id} className="hover:bg-[#F7F3EC]/50 transition-colors">
                  <td className="py-4 px-4 font-bold flex items-center gap-3">
                    <img src={prod.image} alt={prod.name} className="w-10 h-12 object-cover rounded-lg border border-[#DDD4C8]" />
                    <span className="font-serif-luxury font-bold text-sm text-[#151412]">{prod.name}</span>
                  </td>
                  <td className="py-4 px-4 text-[#706A62] font-mono text-[11px]">SKU-{prod.id.toUpperCase()}</td>
                  <td className="py-4 px-4 font-medium">{prod.category}</td>
                  <td className="py-4 px-4 font-bold text-sm">{prod.stock} units</td>
                  <td className="py-4 px-4 font-semibold">
                    {prod.stock > 10 ? (
                      <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Optimal Stock</span>
                      </span>
                    ) : prod.stock > 0 ? (
                      <span className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" />
                        <span>Low Stock Warning</span>
                      </span>
                    ) : (
                      <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-[10px] font-bold uppercase tracking-wider">
                        Depleted
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

