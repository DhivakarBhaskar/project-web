import { createClient } from '@supabase/supabase-js';

// Live Supabase Project Credentials
const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL ||
  import.meta.env.NEXT_PUBLIC_SUPABASE_URL ||
  'https://trhahaizsfhyfkubdyxu.supabase.co';

const SUPABASE_ANON_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_ND2Nw8HAQKQfNwrGCFWlCA_YmU0eKzA';

console.log('[VEYORA AUTH LOG] Active Supabase URL:', SUPABASE_URL);

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);



// Real luxury editorial product database seed
export const INITIAL_PRODUCTS = [
  {
    id: 'prod-1',
    name: 'Luna Leather Handbag',
    category: 'Women',
    category_slug: 'women',
    price: 3499,
    original_price: 4299,
    rating: 4.9,
    reviews_count: 142,
    stock: 15,
    description: 'Sculpted from supple full-grain Italian leather with polished gold-tone hardware. Timeless architectural silhouette for day-to-night elegance.',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=80',
    badge: 'Best Seller',
    is_featured: true,
    colors: ['Cream', 'Tan', 'Noir'],
    sizes: ['One Size']
  },
  {
    id: 'prod-2',
    name: 'Veyora Classic Heritage Sneakers',
    category: 'Men',
    category_slug: 'men',
    price: 2799,
    original_price: 3499,
    rating: 4.8,
    reviews_count: 98,
    stock: 12,
    description: 'Hand-stitched calfskin leather luxury sneakers with ergonomic memory foam footbeds and durable rubber outsoles for modern urban lifestyle.',
    image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1000&q=80',
    badge: 'Popular',
    is_featured: true,
    colors: ['Off-White', 'Soft Grey', 'Camel'],
    sizes: ['40', '41', '42', '43', '44']
  },
  {
    id: 'prod-3',
    name: 'Élan Chronograph Gold Watch',
    category: 'Accessories',
    category_slug: 'accessories',
    price: 4999,
    original_price: 6499,
    rating: 5.0,
    reviews_count: 76,
    stock: 8,
    description: 'Precision Japanese movement encased in brushed 24k gold-plated stainless steel with scratch-resistant sapphire crystal glass.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80',
    badge: 'Luxury Drop',
    is_featured: true,
    colors: ['Gold / White Dial', 'Gold / Black Dial'],
    sizes: ['40mm']
  },
  {
    id: 'prod-4',
    name: 'Noir Acetate Sunglasses',
    category: 'Accessories',
    category_slug: 'accessories',
    price: 1999,
    original_price: 2499,
    rating: 4.7,
    reviews_count: 64,
    stock: 20,
    description: 'Handcrafted Japanese acetate frame featuring 100% UV400 protective polarized lenses in a classic bold square profile.',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=80',
    badge: 'Essential',
    is_featured: true,
    colors: ['Black / Dark Smoke', 'Tortoise / Amber'],
    sizes: ['Standard']
  },
  {
    id: 'prod-5',
    name: 'Soleil Eau de Parfum (100ml)',
    category: 'Lifestyle',
    category_slug: 'lifestyle',
    price: 3299,
    original_price: 4499,
    rating: 4.9,
    reviews_count: 110,
    stock: 18,
    description: 'An alluring amber floral fragrance infused with French bergamot, creamy sandalwood, and warm vanilla absolute.',
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1000&q=80',
    badge: 'Signature',
    is_featured: true,
    colors: ['Glass Bottle'],
    sizes: ['100ml']
  },
  {
    id: 'prod-6',
    name: 'Cashmere Knit Wool Sweater',
    category: 'Women',
    category_slug: 'women',
    price: 3899,
    original_price: 4899,
    rating: 4.9,
    reviews_count: 53,
    stock: 10,
    description: '100% pure Mongolian cashmere pullover offering plush warmth, subtle ribbed trim, and a relaxed luxury silhouette.',
    image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=1000&q=80',
    badge: 'New Season',
    is_featured: false,
    colors: ['Ivory Cream', 'Oatmeal', 'Charcoal'],
    sizes: ['S', 'M', 'L']
  },
  {
    id: 'prod-7',
    name: 'Minimalist Leather Cardholder',
    category: 'Accessories',
    category_slug: 'accessories',
    price: 1299,
    original_price: 1799,
    rating: 4.8,
    reviews_count: 82,
    stock: 25,
    description: 'Slim RFID-blocking card case crafted from vegetable-tanned leather with 5 precision cut slots.',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=1000&q=80',
    badge: 'Handcrafted',
    is_featured: false,
    colors: ['Cognac', 'Espresso', 'Black'],
    sizes: ['Compact']
  },
  {
    id: 'prod-8',
    name: 'Tailored Linen Overshirt',
    category: 'Men',
    category_slug: 'men',
    price: 2999,
    original_price: 3699,
    rating: 4.7,
    reviews_count: 45,
    stock: 14,
    description: 'Breathable organic European flax linen shirt jacket with horn buttons and utility chest pockets.',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1000&q=80',
    badge: 'Sustainable',
    is_featured: false,
    colors: ['Sand Beige', 'Sage Green', 'Navy'],
    sizes: ['M', 'L', 'XL']
  }
];
