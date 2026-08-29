import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, Heart, ShoppingBag, User, Shield, X, Menu, LogOut, Package } from 'lucide-react';
import { useStore } from '../../utils/StoreContext';

export default function CustomerNavbar() {
  const { cart, wishlist, user, logout } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on path change
  useEffect(() => {
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
  }, [location.pathname]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F7F3EC]/95 backdrop-blur-md shadow-sm border-b border-[#DDD4C8]'
            : 'bg-[#F7F3EC] border-b border-[#DDD4C8]/80'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-20 flex items-center justify-between">
          {/* LEFT: Mobile Menu Button & Brand Logo */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#151412] hover:text-[#A88755]"
              aria-label="Toggle Navigation Menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <Link to="/" className="flex items-center gap-3">
              <span className="font-serif-luxury text-2xl sm:text-3xl font-bold tracking-[0.2em] text-[#151412]">
                VEYORA
              </span>
            </Link>
          </div>

          {/* CENTER: Navigation Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold tracking-[0.18em] uppercase text-[#151412]">
            <Link to="/" className="relative py-2 hover:text-[#A88755] transition-colors group">
              <span className={isActive('/') ? 'text-[#A88755]' : ''}>Home</span>
              <span className={`absolute bottom-0 left-0 h-[1.5px] bg-[#A88755] transition-all duration-300 ${isActive('/') ? 'w-full' : 'w-0 group-hover:w-full'}`} />
            </Link>
            <Link to="/products" className="relative py-2 hover:text-[#A88755] transition-colors group">
              <span className={isActive('/products') ? 'text-[#A88755]' : ''}>Shop</span>
              <span className={`absolute bottom-0 left-0 h-[1.5px] bg-[#A88755] transition-all duration-300 ${isActive('/products') ? 'w-full' : 'w-0 group-hover:w-full'}`} />
            </Link>
            <Link to="/category/women" className="relative py-2 hover:text-[#A88755] transition-colors group">
              <span className={isActive('/category/women') ? 'text-[#A88755]' : ''}>Women</span>
              <span className={`absolute bottom-0 left-0 h-[1.5px] bg-[#A88755] transition-all duration-300 ${isActive('/category/women') ? 'w-full' : 'w-0 group-hover:w-full'}`} />
            </Link>
            <Link to="/category/men" className="relative py-2 hover:text-[#A88755] transition-colors group">
              <span className={isActive('/category/men') ? 'text-[#A88755]' : ''}>Men</span>
              <span className={`absolute bottom-0 left-0 h-[1.5px] bg-[#A88755] transition-all duration-300 ${isActive('/category/men') ? 'w-full' : 'w-0 group-hover:w-full'}`} />
            </Link>
            <Link to="/category/accessories" className="relative py-2 hover:text-[#A88755] transition-colors group">
              <span className={isActive('/category/accessories') ? 'text-[#A88755]' : ''}>Accessories</span>
              <span className={`absolute bottom-0 left-0 h-[1.5px] bg-[#A88755] transition-all duration-300 ${isActive('/category/accessories') ? 'w-full' : 'w-0 group-hover:w-full'}`} />
            </Link>
          </nav>

          {/* RIGHT: Action Icons */}
          <div className="flex items-center gap-4 sm:gap-6 text-[#151412]">
            {/* Search Toggle */}
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search Catalog"
              className="p-1.5 hover:text-[#A88755] transition-colors"
            >
              <Search className="w-4 h-4 sm:w-4 sm:h-4" />
            </button>

            {/* Wishlist Link */}
            <Link to="/wishlist" aria-label="Wishlist" className="p-1.5 hover:text-[#A88755] transition-colors relative">
              <Heart className="w-4 h-4 sm:w-4 sm:h-4" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#A88755] text-white text-[9px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart Link with Badge */}
            <Link to="/cart" aria-label="Cart" className="p-1.5 hover:text-[#A88755] transition-colors relative">
              <ShoppingBag className="w-4 h-4 sm:w-4 sm:h-4" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#151412] text-[#EEE6DA] text-[9px] font-bold flex items-center justify-center shadow-sm">
                  {totalCartCount}
                </span>
              )}
            </Link>

            {/* Account Profile / Dropdown */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 p-1 rounded-full hover:ring-2 hover:ring-[#A88755]/50 transition-all"
                  aria-label="User Account Menu"
                >
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.name} className="w-7 h-7 rounded-full object-cover border border-[#DDD4C8]" />
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-[#EEE6DA] text-[#A88755] font-bold text-xs flex items-center justify-center border border-[#DDD4C8]">
                      {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                    </div>
                  )}
                </button>

                {/* Dropdown Menu */}
                {userDropdownOpen && (
                  <div className="absolute right-0 mt-3 w-56 bg-white border border-[#DDD4C8] rounded-2xl shadow-xl py-3 px-2 z-50 text-xs font-medium space-y-1">
                    <div className="px-3 py-2 border-b border-[#DDD4C8]/60 space-y-0.5">
                      <span className="font-bold text-[#151412] block line-clamp-1">{user.name}</span>
                      <span className="text-[11px] text-[#706A62] block line-clamp-1">{user.email}</span>
                    </div>

                    <Link to="/profile" className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#F7F3EC] text-[#151412]">
                      <User className="w-3.5 h-3.5 text-[#A88755]" />
                      <span>My Account</span>
                    </Link>

                    <Link to="/orders" className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#F7F3EC] text-[#151412]">
                      <Package className="w-3.5 h-3.5 text-[#A88755]" />
                      <span>My Orders</span>
                    </Link>

                    <Link to="/wishlist" className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#F7F3EC] text-[#151412]">
                      <Heart className="w-3.5 h-3.5 text-[#A88755]" />
                      <span>Wishlist ({wishlist.length})</span>
                    </Link>

                    {user.isAdmin && (
                      <Link to="/admin/dashboard" className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#EEE6DA]/70 text-[#A88755] font-bold">
                        <Shield className="w-3.5 h-3.5" />
                        <span>Admin Console</span>
                      </Link>
                    )}

                    <button
                      onClick={logout}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-red-50 text-red-600 text-left font-bold pt-2 border-t border-[#DDD4C8]/60"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" aria-label="Sign In" className="p-1.5 hover:text-[#A88755] transition-colors">
                <User className="w-4 h-4 sm:w-4 sm:h-4" />
              </Link>
            )}

            {/* Admin Switcher (Desktop) */}
            <Link
              to="/admin/dashboard"
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#DDD4C8] text-[11px] font-semibold text-[#151412] hover:border-[#A88755] hover:text-[#A88755] transition-colors"
            >
              <Shield className="w-3.5 h-3.5 text-[#A88755]" />
              <span>Admin Portal</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#151412]/60 backdrop-blur-sm flex justify-start">
          <div className="w-4/5 max-w-sm bg-[#F7F3EC] h-full p-6 space-y-6 shadow-2xl flex flex-col justify-between overflow-y-auto">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-[#DDD4C8] pb-4">
                <span className="font-serif-luxury text-xl font-bold tracking-[0.2em] text-[#151412]">VEYORA</span>
                <button onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
                  <X className="w-5 h-5 text-[#706A62]" />
                </button>
              </div>

              <nav className="flex flex-col gap-4 text-xs font-bold uppercase tracking-[0.2em] text-[#151412]">
                <Link to="/" className="py-2 border-b border-[#DDD4C8]/60 hover:text-[#A88755]">Home</Link>
                <Link to="/products" className="py-2 border-b border-[#DDD4C8]/60 hover:text-[#A88755]">Shop Collection</Link>
                <Link to="/category/women" className="py-2 border-b border-[#DDD4C8]/60 hover:text-[#A88755]">Women</Link>
                <Link to="/category/men" className="py-2 border-b border-[#DDD4C8]/60 hover:text-[#A88755]">Men</Link>
                <Link to="/category/accessories" className="py-2 border-b border-[#DDD4C8]/60 hover:text-[#A88755]">Accessories</Link>
                <Link to="/wishlist" className="py-2 border-b border-[#DDD4C8]/60 hover:text-[#A88755]">Wishlist ({wishlist.length})</Link>
                <Link to="/cart" className="py-2 border-b border-[#DDD4C8]/60 hover:text-[#A88755]">Bag ({totalCartCount})</Link>
              </nav>
            </div>

            <div className="space-y-4 pt-4 border-t border-[#DDD4C8]">
              {user ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#EEE6DA] text-[#A88755] font-bold text-xs flex items-center justify-center">
                      {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                    </div>
                    <span className="text-xs font-bold text-[#151412]">{user.name}</span>
                  </div>
                  <button
                    onClick={logout}
                    className="w-full py-2.5 bg-[#151412] text-[#EEE6DA] rounded-xl text-xs font-bold uppercase tracking-wider"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="w-full py-3 bg-[#151412] text-[#EEE6DA] rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <User className="w-4 h-4" />
                  <span>Sign In with Google</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-[#151412]/70 backdrop-blur-sm flex items-start justify-center pt-24 px-4">
          <div className="bg-[#F7F3EC] border border-[#DDD4C8] rounded-3xl w-full max-w-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#DDD4C8] pb-3">
              <span className="font-serif-luxury text-lg text-[#151412]">Search Veyora</span>
              <button onClick={() => setSearchOpen(false)} aria-label="Close search modal" className="text-[#706A62] hover:text-[#151412]">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSearchSubmit} className="flex gap-3">
              <input
                type="text"
                autoFocus
                placeholder="Search leather bags, sneakers, watches..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-white border border-[#DDD4C8] rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#A88755]"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-[#151412] text-[#EEE6DA] rounded-xl text-xs uppercase font-bold tracking-wider hover:bg-[#A88755] transition-colors"
              >
                Search
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

