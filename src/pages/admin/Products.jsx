import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useStore } from '../../utils/StoreContext';
import { Plus, Edit2, Trash2, Star, Eye } from 'lucide-react';

export default function Products() {
  const navigate = useNavigate();
  const { products, deleteProduct } = useStore();

  return (
    <div className="space-y-8 py-2 page-fade-enter">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#DDD4C8] pb-6 gap-4">
        <div>
          <span className="editorial-number">01 / CATALOG INVENTORY</span>
          <h1 className="font-serif-luxury text-3xl font-bold text-[#151412]">PRODUCTS MANAGEMENT</h1>
          <p className="text-xs text-[#706A62]">Synchronized real-time luxury catalog listings & inventory</p>
        </div>
        <Link
          to="/admin/products/new"
          className="px-5 py-3 bg-[#151412] hover:bg-[#A88755] text-[#EEE6DA] rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-colors shadow-md w-fit"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="bg-white border border-[#DDD4C8] rounded-2xl p-12 text-center space-y-4 max-w-md mx-auto shadow-sm">
          <h3 className="font-serif-luxury text-xl font-bold text-[#151412]">No Products Available</h3>
          <p className="text-xs text-[#706A62]">Your store currently has no active products listed.</p>
          <button
            onClick={() => navigate('/admin/products/new')}
            className="px-6 py-2.5 bg-[#151412] text-[#EEE6DA] rounded-xl text-xs font-bold uppercase tracking-wider"
          >
            Create Product
          </button>
        </div>
      ) : (
        <div className="bg-white border border-[#DDD4C8] rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#F7F3EC] border-b border-[#DDD4C8] text-[#706A62] uppercase tracking-wider font-bold">
                  <th className="py-3.5 px-4">Item</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Price</th>
                  <th className="py-3.5 px-4">Stock</th>
                  <th className="py-3.5 px-4">Rating</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDD4C8] text-[#151412]">
                {products.map((prod) => (
                  <tr key={prod.id} className="hover:bg-[#F7F3EC]/50 transition-colors">
                    <td className="py-3.5 px-4 font-semibold flex items-center gap-3">
                      <img
                        src={prod.image}
                        alt={prod.name}
                        className="w-12 h-14 object-cover rounded-lg border border-[#DDD4C8] bg-[#EEE6DA]"
                      />
                      <div>
                        <span className="font-serif-luxury font-bold text-sm text-[#151412] block line-clamp-1">{prod.name}</span>
                        {prod.badge && (
                          <span className="text-[9px] font-bold text-[#A88755] uppercase tracking-wider">{prod.badge}</span>
                        )}
                      </div>
                    </td>

                    <td className="py-3.5 px-4 font-medium text-[#706A62]">{prod.category}</td>

                    <td className="py-3.5 px-4 font-bold">
                      ₹{prod.price.toLocaleString()}
                      {prod.original_price && (
                        <span className="text-[10px] text-[#706A62] line-through block font-normal">
                          ₹{prod.original_price.toLocaleString()}
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 font-semibold">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider font-bold ${
                        prod.stock > 10
                          ? 'bg-emerald-100 text-emerald-800'
                          : prod.stock > 0
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {prod.stock > 0 ? `${prod.stock} units` : 'Out of Stock'}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 font-medium">
                      <div className="flex items-center gap-1 text-[#A88755]">
                        <Star className="w-3.5 h-3.5 fill-[#A88755]" />
                        <span className="font-bold text-[#151412]">{prod.rating}</span>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/product/${prod.id}`}
                          target="_blank"
                          title="View on Storefront"
                          className="p-2 text-[#706A62] hover:text-[#151412] hover:bg-[#F7F3EC] rounded-lg transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => navigate(`/admin/products/${prod.id}/edit`)}
                          title="Edit Product"
                          className="p-2 text-[#706A62] hover:text-[#A88755] hover:bg-[#EEE6DA] rounded-lg transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteProduct(prod.id)}
                          title="Delete Product"
                          className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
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

