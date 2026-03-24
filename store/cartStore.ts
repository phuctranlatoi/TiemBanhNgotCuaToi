/**
 * Cart Store - Zustand state management for shopping cart
 * Implements cart operations with localStorage persistence
 * 
 * Requirements: 3.2, 7.2
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { CartItem } from '@/types/product';

interface CartStore {
  items: CartItem[];
  addItem: (product: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      /**
       * Add item to cart or update quantity if already exists
       * @param product - Product information (without quantity)
       * @param quantity - Quantity to add (default: 1)
       */
      addItem: (product, quantity = 1) => {
        set((state) => {
          const existingItem = state.items.find(
            (item) => item.productId === product.productId
          );

          if (existingItem) {
            // Update quantity if item already exists
            return {
              items: state.items.map((item) =>
                item.productId === product.productId
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              ),
            };
          }

          // Add new item to cart
          return {
            items: [...state.items, { ...product, quantity }],
          };
        });
      },

      /**
       * Remove item from cart
       * @param productId - ID of product to remove
       */
      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((item) => item.productId !== productId),
        }));
      },

      /**
       * Update quantity of item in cart
       * @param productId - ID of product to update
       * @param quantity - New quantity (removes item if quantity <= 0)
       */
      updateQuantity: (productId, quantity) => {
        set((state) => {
          if (quantity <= 0) {
            // Remove item if quantity is 0 or negative
            return {
              items: state.items.filter((item) => item.productId !== productId),
            };
          }

          return {
            items: state.items.map((item) =>
              item.productId === productId ? { ...item, quantity } : item
            ),
          };
        });
      },

      /**
       * Clear all items from cart
       */
      clearCart: () => {
        set({ items: [] });
      },

      /**
       * Calculate total price of all items in cart
       * @returns Total price in VND
       */
      getTotalPrice: () => {
        const { items } = get();
        return items.reduce((total, item) => total + item.price * item.quantity, 0);
      },

      /**
       * Calculate total number of items in cart
       * @returns Total quantity of all items
       */
      getTotalItems: () => {
        const { items } = get();
        return items.reduce((total, item) => total + item.quantity, 0);
      },
    }),
    {
      name: 'bakery-cart-storage', // localStorage key
      storage: createJSONStorage(() => localStorage),
    }
  )
);
