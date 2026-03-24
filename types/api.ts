/**
 * API-related types for request/response handling
 */

import { ApiResponse, PaginationMeta } from './common';
import { Product, Category } from './product';
import { Order } from './order';
import { BlogPost } from './blog';

/**
 * Product listing API response
 */
export interface ProductListResponse {
  products: Product[];
  pagination: PaginationMeta;
}

/**
 * Category listing API response
 */
export interface CategoryListResponse {
  categories: Category[];
}

/**
 * Order listing API response
 */
export interface OrderListResponse {
  orders: Order[];
  pagination: PaginationMeta;
}

/**
 * Blog post listing API response
 */
export interface BlogPostListResponse {
  posts: BlogPost[];
  pagination: PaginationMeta;
}

/**
 * Product search response
 */
export interface ProductSearchResponse {
  results: Product[];
  total: number;
  query: string;
}

/**
 * Shipping fee calculation request
 */
export interface ShippingCalculationRequest {
  address: string;
  ward: string;
  district: string;
  city: string;
  weight: number;
  deliveryType: 'EXPRESS' | 'STANDARD';
}

/**
 * Shipping fee calculation response
 */
export interface ShippingCalculationResponse {
  fee: number;
  estimatedDays: number;
  provider?: string;
}

/**
 * Payment creation request
 */
export interface PaymentCreationRequest {
  orderId: string;
  amount: number;
  returnUrl: string;
  cancelUrl?: string;
}

/**
 * Payment creation response
 */
export interface PaymentCreationResponse {
  paymentUrl: string;
  transactionId: string;
}

/**
 * Payment callback data
 */
export interface PaymentCallbackData {
  orderId: string;
  transactionId: string;
  status: 'SUCCESS' | 'FAILED' | 'CANCELLED';
  amount: number;
  signature: string;
  [key: string]: unknown;
}

/**
 * Generic paginated API response
 */
export type PaginatedApiResponse<T> = ApiResponse<{
  items: T[];
  pagination: PaginationMeta;
}>;
