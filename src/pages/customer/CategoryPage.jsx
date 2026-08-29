import React from 'react';
import { useParams, Link } from 'react-router-dom';
import ProductCard from '../../components/customer/ProductCard';
import { useStore } from '../../utils/StoreContext';
import { ArrowRight } from 'lucide-react';

export default function CategoryPage() {
  const { category } = useParams();
  const { products } = useStore();

  const formattedCategory = category ? category.charAt(0).toUpperCase() + category.slice(1) : 'Collection';

  const categoryProducts = products.filter(
    (p) => p.category.toLowerCase() === (category || '').toLowerCase() || p.category_slug === (category || '').toLowerCase()
  );

  return (
    <div className="space-y-12 py-4 page-fade-enter">
      {/* Editorial Breadcrumb & Header */}
      <div className="border-b border-[#DDD4C8] pb-6 space-y-2 text-left">
        <div className="text-xs text-[#706A62] flex items-center gap-2 mb-2">
          <Link to="/" className="hover:text-[#151412]">HOME</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-[#151412]">CATALOG</Link>
          <span>/</span>
          <span className="text-[#151412] font-semibold uppercase">{formattedCategory}</span>
        </div>
        <span className="editorial-number">CURATED EDIT</span>
        <h1 className="font-serif-luxury text-4xl sm:text-5xl font-bold text-[#151412]">
          {formattedCategory.toUpperCase()} COLLECTION
        </h1>
        <p className="text-xs text-[#706A62] italic">
          "Everyday luxury tailored for the discerning individual."
        </p>
      </div>

      {categoryProducts.length === 0 ? (
        <div className="bg-white border border-[#DDD4C8] rounded-3xl p-12 text-center space-y-4 max-w-lg mx-auto shadow-sm">
          <h3 className="font-serif-luxury text-2xl font-bold text-[#151412]">No Pieces Found</h3>
          <p className="text-xs text-[#706A62]">
            There are currently no items available under the {formattedCategory} category.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#151412] hover:bg-[#A88755] text-[#EEE6DA] rounded-xl text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <span>EXPLORE ALL PIECES</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between text-xs text-[#706A62]">
            <span className="font-bold uppercase tracking-wider">
              {categoryProducts.length} {categoryProducts.length === 1 ? 'PIECE' : 'PIECES'} AVAILABLE
            </span>
            <span className="editorial-number">SEASONAL CURATION</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categoryProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

