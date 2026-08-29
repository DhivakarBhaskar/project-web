import React, { useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useStore } from '../../utils/StoreContext';
import { ShieldCheck, ArrowLeft } from 'lucide-react';

export default function Login() {
  const { user, signInWithGoogle, authLoading } = useStore();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const redirectPath = searchParams.get('redirect') || '/profile';

  useEffect(() => {
    if (user && !authLoading) {
      navigate(redirectPath, { replace: true });
    }
  }, [user, authLoading, redirectPath, navigate]);

  const handleGoogleLogin = async () => {
    await signInWithGoogle(redirectPath);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 page-fade-enter">
      <div className="max-w-md w-full bg-white border border-[#DDD4C8] rounded-3xl p-8 sm:p-10 shadow-xl space-y-8 text-center relative overflow-hidden">
        {/* Subtle Luxury Corner Accent */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-[#EEE6DA]/40 rounded-bl-full -z-0" />

        <div className="space-y-4 relative z-10">
          <Link to="/" className="inline-block">
            <span className="font-serif-luxury text-3xl font-bold tracking-[0.25em] text-[#151412]">
              VEYORA
            </span>
          </Link>

          <div className="space-y-1">
            <span className="editorial-number">01 / ACCOUNT ACCESS</span>
            <h1 className="font-serif-luxury text-3xl font-bold text-[#151412]">
              Welcome to Veyora
            </h1>
            <p className="text-xs text-[#706A62] italic pt-1">
              "Discover pieces worth keeping."
            </p>
          </div>
        </div>

        {/* Action Button: Google OAuth */}
        <div className="space-y-4 relative z-10 pt-2">
          <button
            onClick={handleGoogleLogin}
            className="w-full py-4 px-6 bg-[#151412] hover:bg-[#A88755] text-[#EEE6DA] rounded-2xl font-bold text-xs uppercase tracking-[0.15em] transition-all duration-300 shadow-md flex items-center justify-center gap-3 group transform hover:-translate-y-0.5"
          >
            {/* SVG Official Google G Logo */}
            <svg className="w-5 h-5 bg-white rounded-full p-0.5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>Continue with Google</span>
          </button>

          <div className="flex items-center gap-2 justify-center text-[11px] text-[#706A62]">
            <ShieldCheck className="w-4 h-4 text-[#A88755]" />
            <span>Secure 256-bit OAuth authentication via Supabase</span>
          </div>
        </div>

        {/* Footer Terms Note */}
        <div className="pt-6 border-t border-[#DDD4C8] text-[11px] text-[#706A62] space-y-3 relative z-10">
          <p>
            By continuing, you agree to Veyora's <a href="#" className="underline text-[#151412]">Terms of Service</a> and <a href="#" className="underline text-[#151412]">Privacy Policy</a>.
          </p>
          <div>
            <Link to="/" className="inline-flex items-center gap-1 text-xs font-bold text-[#151412] hover:text-[#A88755] transition-colors">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Storefront</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
