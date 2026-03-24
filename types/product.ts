/**
 * Product-related types and interfaces
 */

import { Timestamp } from './common';

/**
 * Product entity from Firestore
 */
export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  categoryName: string;
  images: string[];
  thumbnail: string;

  // Product details
  ingredients: string[];
  allergens: string[];
  origin: string;
  weight: number;
  servingSize?: string;

  // Storage and usage
  storageInstructions: string;
  usageInstructions: string;
  shelfLife: string;

  // Inventory
  inStock: boolean;
  stockQuantity: number;

  // Metadata
  isNew: boolean;
  isBestSeller: boolean;
  isFeatured: boolean;
  tags: string[];

  // SEO
  metaTitle?: string;
  metaDescription?: string;

  // Timestamps
  createdAt: Timestamp;
  updatedAt: Timestamp;

  // Stats
  viewCount: number;
  orderCount: number;
  rating?: number;
  reviewCount?: number;
}

/**
 * Category entity from Firestore
 */
export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  icon?: string;
  order: number;
  isActive: boolean;
  productCount: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

/**
 * Product filter options
 */
export interface ProductFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
  isFeatured?: boolean;
  tags?: string[];
}

/**
 * Product sort options
 */
export type ProductSortBy =
  | 'price_asc'
  | 'price_desc'
  | 'newest'
  | 'best_selling'
  | 'rating';

/**
 * Product query parameters
 */
export interface ProductQueryParams {
  category?: string;
  sortBy?: ProductSortBy;
  limit?: number;
  offset?: number;
  search?: string;
}

/**
 * Cart item representation
 */
export interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
  specialInstructions?: string;
}
