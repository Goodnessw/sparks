export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  images: string[];
  description: string;
  category: string;
  tags: string[];
  stock: number;
  variants?: ProductVariant[];
  badges?: ('NEW' | 'DEAL' | 'BESTSELLER')[];
}

export interface ProductVariant {
  id: string;
  name: string;
  value: string;
  type: 'color' | 'size';
  price?: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image?: string;
  productCount: number;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  selectedVariants?: { [key: string]: string };
}

export interface WishlistItem {
  id: string;
  product: Product;
  addedAt: Date;
}

export interface FilterOptions {
  categories: string[];
  priceRange: [number, number];
  rating: number;
  inStock: boolean;
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest';