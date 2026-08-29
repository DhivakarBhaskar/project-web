import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#151412] flex flex-col items-center justify-center text-center p-6 page-fade-enter">
      <div className="space-y-6 max-w-md bg-white border border-[#DDD4C8] rounded-3xl p-10 shadow-xl">
        <span className="editorial-number">404 ERROR</span>
        <h1 className="font-serif-luxury text-7xl font-bold tracking-widest text-[#151412]">
          404
        </h1>
        <div className="space-y-2">
          <h2 className="font-serif-luxury text-2xl font-bold text-[#151412]">
            Piece Not Found
          </h2>
          <p className="text-xs text-[#706A62] leading-relaxed italic">
            "The destination you sought does not exist or has been relocated within our collection."
          </p>
        </div>
        <div className="pt-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#151412] hover:bg-[#A88755] text-[#EEE6DA] rounded-xl font-bold text-xs uppercase tracking-[0.15em] transition-colors shadow-md"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>RETURN TO STOREFRONT</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

