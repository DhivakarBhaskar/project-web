import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { LayoutDashboard, Package, PlusCircle, FolderTree, ShoppingCart, Users, Layers, Tag, BarChart3, Settings, ArrowLeft } from 'lucide-react';

export default function Sidebar() {
  const adminLinks = [
    { label: 'Overview', path: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Products', path: '/admin/products', icon: Package },
    { label: 'Add Product', path: '/admin/products/new', icon: PlusCircle },
    { label: 'Categories', path: '/admin/categories', icon: FolderTree },
    { label: 'Orders', path: '/admin/orders', icon: ShoppingCart },
    { label: 'Customers', path: '/admin/customers', icon: Users },
    { label: 'Inventory', path: '/admin/inventory', icon: Layers },
    { label: 'Coupons', path: '/admin/coupons', icon: Tag },
    { label: 'Analytics', path: '/admin/analytics', icon: BarChart3 },
    { label: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-[#151412] text-[#EEE6DA] border-r border-[#2A2724] py-8 px-4 flex flex-col justify-between flex-shrink-0 min-h-screen">
      <div className="space-y-8">
        <div className="px-3 border-b border-[#2A2724] pb-6 space-y-1">
          <Link to="/" className="font-serif-luxury text-xl font-bold tracking-[0.2em] text-white block">
            VEYORA
          </Link>
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#A88755] block">
            ADMIN CONSOLE
          </span>
        </div>

        <nav className="flex flex-col gap-1.5 text-xs uppercase tracking-wider font-semibold">
          {adminLinks.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.label}
                to={link.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'bg-[#A88755] text-white font-bold shadow-md'
                      : 'text-[#9E9589] hover:bg-[#252320] hover:text-white'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                <span>{link.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="pt-6 border-t border-[#2A2724] px-2">
        <Link
          to="/"
          className="flex items-center gap-2 text-xs font-semibold text-[#9E9589] hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Exit to Storefront</span>
        </Link>
      </div>
    </aside>
  );
}

