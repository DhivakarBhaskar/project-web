import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import ProductCard from '../../components/customer/ProductCard';
import { useStore } from '../../utils/StoreContext';
import { Search, ArrowRight } from 'lucide-react';

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const { products } = useStore();

  const results = products.filter((product) => {
    if (!query) return false;
    const q = query.toLowerCase();
    return (
      product.name.toLowerCase().includes(q) ||
      product.category.toLowerCase().includes(q) ||
      (product.description && product.description.toLowerCase().includes(q))
    );
  });

  return (
    <div className="space-y-12 py-4 page-fade-enter">
      {/* Editorial Search Header */}
      <div className="border-b border-[#DDD4C8] pb-6 space-y-2 text-left">
        <span className="editorial-number">CATALOG SEARCH</span>
        <h1 className="font-serif-luxury text-4xl sm:text-5xl font-bold text-[#151412]">
          {query ? `SEARCH RESULTS FOR "${query.toUpperCase()}"` : 'CATALOG SEARCH'}
        </h1>
        <p className="text-xs text-[#706A62] italic">
          {query ? `"Matching pieces found in our collection."` : 'Enter keywords to discover curated items.'}
        </p>
      </div>

      {results.length === 0 ? (
        <div className="bg-white border border-[#DDD4C8] rounded-3xl p-12 text-center space-y-4 max-w-lg mx-auto shadow-sm">
          <div className="w-16 h-16 rounded-full bg-[#EEE6DA] flex items-center justify-center mx-auto text-[#A88755]">
            <Search className="w-7 h-7 stroke-[1.5]" />
          </div>
          <h3 className="font-serif-luxury text-2xl font-bold text-[#151412]">No Pieces Matched Your Search</h3>
          <p className="text-xs text-[#706A62]">
            {query
              ? `We couldn't find any items matching "${query}". Try searching for categories like leather, sneakers, or watches.`
              : 'Please enter a search term.'}
          </p>
          <div className="pt-2">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#151412] hover:bg-[#A88755] text-[#EEE6DA] rounded-xl text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <span>BROWSE ALL PIECES</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between text-xs text-[#706A62]">
            <span className="font-bold uppercase tracking-wider">
              {results.length} {results.length === 1 ? 'PIECE' : 'PIECES'} FOUND
            </span>
            <span className="editorial-number">FILTERED EDIT</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

