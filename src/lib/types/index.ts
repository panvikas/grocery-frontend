// ============================================================
// TypeScript Interfaces — Matching backend Mongoose models
// ============================================================

/** User model (returned from auth endpoints) */
export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  createdAt?: string;
  updatedAt?: string;
}

/** Category model */
export interface Category {
  _id: string;
  name: string;
  createdAt?: string;
}

/** Product model (category is populated) */
export interface Product {
  _id: string;
  title: string;
  description: string;
  price: number;
  category: Category;
  images: string[];
  stock: number;
  createdAt?: string;
  updatedAt?: string;
}

/** Single order item within an order */
export interface OrderItem {
  product: Product;
  quantity: number;
  price: number;
}

/** Shipping address embedded in an order */
export interface ShippingAddress {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

/** Order model */
export interface Order {
  _id: string;
  user: User | string;
  products: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress: ShippingAddress;
  createdAt?: string;
  updatedAt?: string;
}

// ============================================================
// Cart types (client-side only)
// ============================================================

export interface CartItem {
  product: Product;
  quantity: number;
}

// ============================================================
// API Response types
// ============================================================

/** Standard pagination metadata from the backend */
export interface Pagination {
  page: number;
  limit: number;
  totalPages: number;
  totalItems: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

/** Generic API response wrapper */
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

/** Paginated API response */
export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: Pagination;
}

/** Auth response from login/register */
export interface AuthResponse {
  success: boolean;
  message: string;
  user: User;
  accessToken: string;
  refreshToken: string;
}

/** Token refresh response */
export interface RefreshResponse {
  success: boolean;
  message: string;
  accessToken: string;
  refreshToken: string;
}

// ============================================================
// Request payload types
// ============================================================

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface ProductQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: 'price_asc' | 'price_desc' | 'newest' | 'oldest';
}

export interface CreateOrderPayload {
  products: { product: string; quantity: number }[];
  shippingAddress: ShippingAddress;
}

export interface CreateProductPayload {
  title: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  stock: number;
}
