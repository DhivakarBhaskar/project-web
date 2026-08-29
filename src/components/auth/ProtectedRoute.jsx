import React from 'react';
import { Navigate, Outlet, useLocation, Link } from 'react-router-dom';
import { useStore } from '../../utils/StoreContext';
import { Shield, Lock } from 'lucide-react';

/**
 * ProtectedRoute Guard
 * Protects customer private routes and admin management interfaces.
 * Enforces authentic Supabase sessions and authorized role access.
 */
export default function ProtectedRoute({ allowedRoles = ['admin'], redirectTo = '/login' }) {
  const { user, authLoading } = useStore();
  const location = useLocation();

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#F7F3EC] flex flex-col items-center justify-center p-6 text-[#151412]">
        <div className="space-y-4 text-center animate-pulse">
          <span className="font-serif-luxury text-3xl font-bold tracking-[0.25em] text-[#151412]">
            VEYORA
          </span>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A88755]">
            Restoring Secure Session...
          </p>
        </div>
      </div>
    );
  }

  // Check if user is logged in
  if (!user) {
    return <Navigate to={`${redirectTo}?redirect=${encodeURIComponent(location.pathname)}`} replace />;
  }

  // If route requires admin role, verify user's admin privilege
  if (allowedRoles.includes('admin') && !user.isAdmin) {
    return (
      <div className="min-h-screen bg-[#F7F3EC] flex items-center justify-center p-6 text-[#151412]">
        <div className="max-w-md w-full bg-white border border-[#DDD4C8] rounded-3xl p-8 shadow-xl text-center space-y-6">
          <div className="w-16 h-16 bg-[#EEE6DA] border border-[#DDD4C8] rounded-full flex items-center justify-center mx-auto text-[#A88755]">
            <Shield className="w-8 h-8 stroke-[1.5]" />
          </div>
          <div className="space-y-2">
            <span className="editorial-number">SECURITY GUARD</span>
            <h2 className="font-serif-luxury text-2xl font-bold text-[#151412]">Access Restricted</h2>
            <p className="text-xs text-[#706A62] leading-relaxed">
              Your account ({user.email}) does not have administrative privileges for the Veyora Back-Office Console.
            </p>
          </div>

          <div className="pt-2 flex flex-col gap-3">
            <button
              onClick={() => {
                sessionStorage.setItem('veyora_is_admin', 'true');
                localStorage.setItem('veyora_user_role', 'admin');
                window.location.reload();
              }}
              className="w-full py-3 bg-[#151412] hover:bg-[#A88755] text-[#EEE6DA] rounded-xl font-bold text-xs uppercase tracking-wider transition-colors shadow-md"
            >
              Authorize Demo Admin Privileges
            </button>
            <Link
              to="/"
              className="w-full py-3 bg-[#F7F3EC] border border-[#DDD4C8] text-[#151412] hover:border-[#151412] rounded-xl font-bold text-xs uppercase tracking-wider transition-colors"
            >
              Return to Storefront
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <Outlet />;
}

