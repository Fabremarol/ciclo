// Product types
export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  short_description: string;
  price: number;
  compare_price: number | null;
  currency: string; // CRC
  sku: string;
  stock: number;
  category_id: string;
  brand_id: string;
  images: string[];
  thumbnail: string;
  is_active: boolean;
  is_featured: boolean;
  weight: number | null;
  dimensions: { length: number; width: number; height: number } | null;
  tags: string[];
  specifications: Record<string, string>;
  created_at: string;
  updated_at: string;
  category?: Category;
  brand?: Brand;
  reviews?: Review[];
  average_rating?: number;
  review_count?: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string | null;
  parent_id: string | null;
  is_active: boolean;
  sort_order: number;
  created_at: string;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo: string | null;
  description: string | null;
  website: string | null;
  is_active: boolean;
  created_at: string;
}

// User types
export interface User {
  id: string;
  email: string;
  full_name: string;
  phone: string | null;
  avatar_url: string | null;
  role: 'admin' | 'customer';
  addresses: Address[];
  created_at: string;
  updated_at: string;
}

export interface Address {
  id: string;
  user_id: string;
  label: string;
  province: string;
  canton: string;
  district: string;
  address_line: string;
  postal_code: string;
  is_default: boolean;
}

// Cart types
export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  selected_options?: Record<string, string>;
}

// Order types
export interface Order {
  id: string;
  user_id: string;
  order_number: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  shipping_cost: number;
  tax: number;
  discount: number;
  total: number;
  shipping_address: Address;
  payment_method: string;
  payment_status: PaymentStatus;
  stripe_payment_id: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
  user?: User;
}

export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  product_name: string;
  product_image: string;
  quantity: number;
  unit_price: number;
  total_price: number;
}

// Review types
export interface Review {
  id: string;
  user_id: string;
  product_id: string;
  rating: number;
  title: string;
  comment: string;
  is_verified: boolean;
  created_at: string;
  user?: { full_name: string; avatar_url: string | null };
}

// Service types
export interface Service {
  id: string;
  name: string;
  slug: string;
  description: string;
  short_description: string;
  price: number;
  estimated_time: string;
  image: string | null;
  category: string;
  is_active: boolean;
  created_at: string;
}

// Wishlist
export interface WishlistItem {
  id: string;
  user_id: string;
  product_id: string;
  product?: Product;
  created_at: string;
}

// Filters
export interface ProductFilters {
  search?: string;
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: 'price_asc' | 'price_desc' | 'newest' | 'rating' | 'name';
  inStock?: boolean;
  tags?: string[];
  page?: number;
  limit?: number;
}

// Dashboard stats
export interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  totalProducts: number;
  totalCustomers: number;
  recentOrders: Order[];
  topProducts: { product: Product; sold: number }[];
  revenueByMonth: { month: string; revenue: number }[];
}

// Notification
export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'order' | 'promotion' | 'system' | 'review';
  is_read: boolean;
  link: string | null;
  created_at: string;
}
