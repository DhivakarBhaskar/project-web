import React from 'react';
import { useStore } from '../../utils/StoreContext';
import { Users, Mail, ShieldCheck, Star } from 'lucide-react';

export default function Customers() {
  const { user } = useStore();

  const customerList = [
    {
      id: user?.id || 'usr-1',
      name: user?.name || 'Alexander Veyora',
      email: user?.email || 'alexander@veyora.com',
      ordersCount: 3,
      spent: 12499,
      tier: 'Privilege Gold',
      authMethod: 'Google OAuth'
    },
    {
      id: 'usr-2',
      name: 'Eleanor Vance',
      email: 'eleanor.vance@gmail.com',
      ordersCount: 2,
      spent: 8998,
      tier: 'Privilege VIP',
      authMethod: 'Google OAuth'
    },
    {
      id: 'usr-3',
      name: 'Sophia Laurent',
      email: 'sophia.l@fashion.co',
      ordersCount: 5,
      spent: 24500,
      tier: 'Privilege Platinum',
      authMethod: 'Supabase Auth'
    }
  ];

  return (
    <div className="space-y-8 py-2 page-fade-enter">
      <div className="border-b border-[#DDD4C8] pb-6 text-left">
        <span className="editorial-number">04 / CLIENT CONCIERGE</span>
        <h1 className="font-serif-luxury text-3xl font-bold text-[#151412]">CUSTOMER DIRECTORY</h1>
        <p className="text-xs text-[#706A62]">Registered Veyora privilege members & authentic Google OAuth sessions</p>
      </div>

      <div className="bg-white border border-[#DDD4C8] rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#F7F3EC] border-b border-[#DDD4C8] text-[#706A62] uppercase tracking-wider font-bold">
                <th className="py-3.5 px-4">Client Name</th>
                <th className="py-3.5 px-4">Email</th>
                <th className="py-3.5 px-4">Orders Placed</th>
                <th className="py-3.5 px-4">Total Expenditure</th>
                <th className="py-3.5 px-4">Privilege Tier</th>
                <th className="py-3.5 px-4">Auth Method</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DDD4C8] text-[#151412]">
              {customerList.map((client) => (
                <tr key={client.id} className="hover:bg-[#F7F3EC]/50 transition-colors">
                  <td className="py-4 px-4 font-bold flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#EEE6DA] text-[#A88755] font-bold text-xs flex items-center justify-center border border-[#DDD4C8]">
                      {client.name.charAt(0)}
                    </div>
                    <span>{client.name}</span>
                  </td>
                  <td className="py-4 px-4 text-[#706A62]">{client.email}</td>
                  <td className="py-4 px-4 font-bold">{client.ordersCount} orders</td>
                  <td className="py-4 px-4 font-bold text-[#151412]">₹{client.spent.toLocaleString()}</td>
                  <td className="py-4 px-4 font-semibold">
                    <span className="px-3 py-1 bg-[#EEE6DA] text-[#A88755] rounded-full text-[10px] uppercase font-bold tracking-wider">
                      {client.tier}
                    </span>
                  </td>
                  <td className="py-4 px-4 font-medium text-emerald-800 flex items-center gap-1.5 pt-4">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{client.authMethod}</span>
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

