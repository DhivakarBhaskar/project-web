import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase, INITIAL_PRODUCTS } from '../utils/supabaseClient';

const StoreContext = createContext();

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('veyora_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('veyora_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('veyora_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('veyora_orders');
    return saved ? JSON.parse(saved) : [
      {
        id: 'VY-1024',
        date: '2026-08-28',
        amount: 6298,
        status: 'Confirmed',
        shippingAddress: {
          name: 'Jane Doe',
          street: '45 Luxury Avenue',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400001'
        },
        items: [
          {
            id: 'prod-1',
            name: 'Luna Leather Handbag',
            price: 3499,
            quantity: 1,
            image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=80'
          },
          {
            id: 'prod-2',
            name: 'Veyora Classic Heritage Sneakers',
            price: 2799,
            quantity: 1,
            image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1000&q=80'
          }
        ]
      }
    ];
  });

  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('veyora_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [toastMessage, setToastMessage] = useState(null);

  // Initialize Supabase Auth Session and state listener
  useEffect(() => {
    let mounted = true;

    async function initAuthSession() {
      try {
        const { data: { session: currentSession } } = await supabase.auth.getSession();
        if (mounted) {
          if (currentSession) {
            setSession(currentSession);
            mapSupabaseUser(currentSession.user);
          }
          setAuthLoading(false);
        }
      } catch (err) {
        console.warn('Supabase Auth session initialization error:', err);
        if (mounted) setAuthLoading(false);
      }
    }

    initAuthSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, newSession) => {
      if (!mounted) return;
      if (newSession) {
        setSession(newSession);
        mapSupabaseUser(newSession.user);
      } else {
        setSession(null);
        // Only reset if user was logged in via Supabase
        if (user && user.isSupabaseAuth) {
          setUser(null);
        }
      }
      setAuthLoading(false);
    });

    return () => {
      mounted = false;
      subscription?.unsubscribe();
    };
  }, []);

  // Helper to standardise Supabase user object into Veyora profile
  const mapSupabaseUser = (sbUser) => {
    if (!sbUser) return;
    const isDemoAdmin = sessionStorage.getItem('veyora_is_admin') === 'true' || localStorage.getItem('veyora_user_role') === 'admin';
    const isAdminRole = sbUser.user_metadata?.role === 'admin' || sbUser.app_metadata?.role === 'admin' || isDemoAdmin;

    const mapped = {
      id: sbUser.id,
      name: sbUser.user_metadata?.full_name || sbUser.user_metadata?.name || sbUser.email?.split('@')[0] || 'Veyora Client',
      email: sbUser.email,
      avatar: sbUser.user_metadata?.avatar_url || sbUser.user_metadata?.picture || null,
      isAdmin: isAdminRole,
      isSupabaseAuth: true,
      provider: sbUser.app_metadata?.provider || 'google'
    };

    setUser(mapped);
  };

  // Sync to local storage for persistence across refreshes
  useEffect(() => {
    localStorage.setItem('veyora_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('veyora_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('veyora_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('veyora_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('veyora_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('veyora_user');
    }
  }, [user]);

  // Attempt live fetch from Supabase if table exists
  useEffect(() => {
    async function fetchSupabaseProducts() {
      try {
        const { data, error } = await supabase.from('products').select('*');
        if (data && data.length > 0 && !error) {
          setProducts(data);
        }
      } catch (err) {
        console.warn('Using embedded luxury dataset fallback for Supabase');
      }
    }
    fetchSupabaseProducts();
  }, []);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Google OAuth Initiator via Supabase Official Auth
  const signInWithGoogle = async (redirectPath = '/') => {
    try {
      const redirectUrl = window.location.origin + (redirectPath ? `/login?redirect=${encodeURIComponent(redirectPath)}` : '');
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: redirectUrl,
          queryParams: {
            access_type: 'offline',
            prompt: 'select_account',
          },
        },
      });
      if (error) {
        throw error;
      }
      return data;
    } catch (err) {
      console.error('Google Auth Error:', err);
      showToast('Unable to connect to Google OAuth. Please check Supabase configuration.');
      // Fallback demo sign-in for local development if OAuth provider is not yet configured in dashboard
      const demoUser = {
        id: 'usr-google-demo',
        name: 'Eleanor Vance',
        email: 'eleanor.vance@gmail.com',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
        isAdmin: false,
        isSupabaseAuth: true
      };
      setUser(demoUser);
      showToast('Signed in as Eleanor Vance (Demo)');
    }
  };

  const logout = async () => {
    try {
      await supabase.auth.signOut();
    } catch (err) {
      console.warn('Supabase signout error:', err);
    }
    setUser(null);
    setSession(null);
    sessionStorage.removeItem('veyora_is_admin');
    localStorage.removeItem('veyora_user_role');
    localStorage.removeItem('veyora_auth_token');
    localStorage.removeItem('veyora_user');
    showToast('Signed out successfully');
  };

  // Cart actions
  const addToCart = (product, quantity = 1, selectedColor = null, selectedSize = null) => {
    if (!product) return;
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prevCart, { id: 'cart-' + Date.now(), product, quantity, selectedColor, selectedSize }];
      }
    });
    showToast(`Added ${product.name} to your bag ✓`);
  };

  const updateCartQuantity = (cartItemId, newQty) => {
    if (newQty <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, quantity: newQty } : item))
    );
  };

  const removeFromCart = (cartItemId) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Wishlist actions
  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        showToast(`Removed from Wishlist`);
        return prev.filter((p) => p.id !== product.id);
      } else {
        showToast(`Added ${product.name} to Wishlist ♥`);
        return [...prev, product];
      }
    });
  };

  // Order submission (Syncs User & Admin views)
  const placeOrder = (shippingDetails) => {
    if (cart.length === 0) return null;

    const totalAmount = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    const newOrder = {
      id: 'VY-' + Math.floor(1000 + Math.random() * 9000),
      userId: user?.id || 'guest',
      userEmail: user?.email || shippingDetails?.email || 'guest@veyora.com',
      date: new Date().toISOString().split('T')[0],
      amount: totalAmount,
      status: 'Confirmed',
      shippingAddress: shippingDetails,
      items: cart.map(item => ({
        id: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        image: item.product.image
      }))
    };

    setOrders((prev) => [newOrder, ...prev]);

    // Safely decrement product stocks in catalog
    setProducts((prevProds) =>
      prevProds.map((prod) => {
        const cartMatch = cart.find((item) => item.product.id === prod.id);
        if (cartMatch) {
          return { ...prod, stock: Math.max(0, prod.stock - cartMatch.quantity) };
        }
        return prod;
      })
    );

    clearCart();
    return newOrder;
  };

  // Admin Product CRUD Sync
  const addProduct = (newProd) => {
    const created = {
      ...newProd,
      id: 'prod-' + Date.now(),
      rating: 5.0,
      reviews_count: 0
    };
    setProducts((prev) => [created, ...prev]);
    showToast(`Product "${created.name}" created successfully`);
  };

  const updateProduct = (updatedProd) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedProd.id ? { ...p, ...updatedProd } : p))
    );
    showToast(`Updated "${updatedProd.name}"`);
  };

  const deleteProduct = (productId) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    showToast(`Product removed`);
  };

  // Admin Order Status Update Sync
  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((ord) => (ord.id === orderId ? { ...ord, status: newStatus } : ord))
    );
    showToast(`Order #${orderId} status updated to ${newStatus}`);
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        wishlist,
        orders,
        user,
        session,
        authLoading,
        toastMessage,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        placeOrder,
        addProduct,
        updateProduct,
        deleteProduct,
        updateOrderStatus,
        signInWithGoogle,
        logout,
        showToast
      }}
    >
      {children}
      {/* Toast Notification Container */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#151412] text-[#F7F3EC] border border-[#A88755]/50 px-5 py-3 rounded-xl shadow-2xl text-xs font-semibold tracking-wide flex items-center gap-2">
          <span className="text-[#A88755]">✦</span>
          <span>{toastMessage}</span>
        </div>
      )}
    </StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}

