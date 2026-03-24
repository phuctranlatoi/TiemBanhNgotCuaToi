/**
 * Order-related types and interfaces
 */

import {
  Timestamp,
  PaymentMethod,
  PaymentStatus,
  ShippingMethod,
  OrderStatus,
} from './common';

/**
 * Customer information for orders
 */
export interface CustomerInfo {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  ward: string;
  district: string;
  city: string;
  notes?: string;
}

/**
 * Order item with product details
 */
export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
  subtotal: number;
  specialInstructions?: string;
}

/**
 * Status update history entry
 */
export interface StatusUpdate {
  status: string;
  timestamp: Timestamp;
  note?: string;
  updatedBy?: string;
}

/**
 * Order entity from Firestore
 */
export interface Order {
  id: string;
  orderNumber: string;

  // Customer information
  customerId?: string;
  customerInfo: CustomerInfo;

  // Order items
  items: OrderItem[];

  // Pricing
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;

  // Payment
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  paymentTransactionId?: string;

  // Shipping
  shippingMethod: ShippingMethod;
  shippingProvider?: string;
  trackingNumber?: string;
  estimatedDelivery?: Timestamp;

  // Status
  status: OrderStatus;
  statusHistory: StatusUpdate[];

  // Timestamps
  createdAt: Timestamp;
  updatedAt: Timestamp;
  deliveredAt?: Timestamp;
  cancelledAt?: Timestamp;

  // Notes
  adminNotes?: string;
  cancellationReason?: string;
}

/**
 * Order creation payload
 */
export interface CreateOrderPayload {
  customerInfo: CustomerInfo;
  items: OrderItem[];
  paymentMethod: PaymentMethod;
  shippingMethod: ShippingMethod;
  discount?: number;
}

/**
 * Order query filters
 */
export interface OrderFilters {
  customerId?: string;
  status?: OrderStatus;
  paymentStatus?: PaymentStatus;
  startDate?: Date;
  endDate?: Date;
}
