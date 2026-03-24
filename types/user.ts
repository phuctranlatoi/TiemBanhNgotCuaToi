/**
 * User-related types and interfaces
 */

import { Timestamp, UserRole } from './common';

/**
 * Address information
 */
export interface Address {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  address: string;
  ward: string;
  district: string;
  city: string;
  isDefault: boolean;
}

/**
 * User entity from Firestore
 */
export interface User {
  id: string;
  email: string;
  displayName: string;
  phoneNumber?: string;
  photoURL?: string;

  // Saved addresses
  addresses: Address[];
  defaultAddressId?: string;

  // Preferences
  favoriteProducts: string[];

  // Metadata
  role: UserRole;
  isActive: boolean;

  // Stats
  totalOrders: number;
  totalSpent: number;

  // Timestamps
  createdAt: Timestamp;
  lastLoginAt: Timestamp;
  updatedAt: Timestamp;
}

/**
 * User profile update payload
 */
export interface UpdateUserProfilePayload {
  displayName?: string;
  phoneNumber?: string;
  photoURL?: string;
}

/**
 * Address creation/update payload
 */
export interface AddressPayload {
  label: string;
  fullName: string;
  phone: string;
  address: string;
  ward: string;
  district: string;
  city: string;
  isDefault?: boolean;
}
