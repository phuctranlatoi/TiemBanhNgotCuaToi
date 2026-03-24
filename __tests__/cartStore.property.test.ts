/**
 * Property-based tests for cart store
 * **Validates: Requirements 3.2**
 */

import * as fc from 'fast-check';
import {
  defaultPropertyTestConfig,
  formatPropertyTest,
} from '@/lib/test-utils/property-test-helpers';
import { cartArbitrary } from '@/lib/test-utils/property-generators';
import { useCartStore } from '@/store/cartStore';
import { CartItem } from '@/types/product';

describe('Cart Store Property Tests', () => {
  // Clear cart before each test (but not localStorage - let Zustand manage it)
  beforeEach(() => {
    const store = useCartStore.getState();
    store.clearCart();
  });

  // Clean up after each test
  afterEach(() => {
    const store = useCartStore.getState();
    store.clearCart();
  });

  it(
    formatPropertyTest(
      'bakery-ecommerce-website',
      3,
      'Cart State Consistency'
    ),
    () => {
      /**
       * Property 3: Cart State Consistency
       * **Validates: Requirements 3.2**
       * 
       * This property verifies that:
       * 1. Cart total equals sum of (item price × quantity) for all items
       * 2. Item count equals sum of all quantities
       */
      fc.assert(
        fc.property(cartArbitrary, (cartItems: CartItem[]) => {
          const store = useCartStore.getState();
          
          // Clear cart and add all items
          store.clearCart();
          cartItems.forEach((item) => {
            store.addItem(
              {
                productId: item.productId,
                name: item.name,
                price: item.price,
                imageUrl: item.imageUrl,
              },
              item.quantity
            );
          });

          // Calculate expected total price
          const expectedTotalPrice = cartItems.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
          );

          // Calculate expected total items
          const expectedTotalItems = cartItems.reduce(
            (sum, item) => sum + item.quantity,
            0
          );

          // Get actual values from store
          const actualTotalPrice = store.getTotalPrice();
          const actualTotalItems = store.getTotalItems();

          // Verify cart total equals sum of (item price × quantity)
          expect(actualTotalPrice).toBe(expectedTotalPrice);

          // Verify item count equals sum of all quantities
          expect(actualTotalItems).toBe(expectedTotalItems);

          return true;
        }),
        defaultPropertyTestConfig
      );
    }
  );

  it(
    formatPropertyTest(
      'bakery-ecommerce-website',
      4,
      'Cart Persistence Round-Trip'
    ),
    () => {
      /**
       * Property 4: Cart Persistence Round-Trip
       * **Validates: Requirements 7.2**
       * 
       * This property verifies that:
       * Cart state saved to localStorage and retrieved maintains same products, quantities, and prices
       */
      fc.assert(
        fc.property(cartArbitrary, (cartItems: CartItem[]) => {
          const store = useCartStore.getState();
          
          // Clear cart to start fresh
          store.clearCart();
          
          // Add all items to cart
          cartItems.forEach((item) => {
            store.addItem(
              {
                productId: item.productId,
                name: item.name,
                price: item.price,
                imageUrl: item.imageUrl,
              },
              item.quantity
            );
          });

          // Get the current cart state
          const originalItems = [...store.items];
          const originalTotalPrice = store.getTotalPrice();
          const originalTotalItems = store.getTotalItems();

          // Get persisted state from localStorage (persistence is synchronous)
          const persistedState = localStorage.getItem('bakery-cart-storage');
          expect(persistedState).not.toBeNull();
          
          const parsedState = JSON.parse(persistedState!);
          const persistedItems = parsedState.state.items;

          // Verify persisted items match original items
          expect(persistedItems).toHaveLength(originalItems.length);

          // Verify each item's properties are preserved
          originalItems.forEach((originalItem, index) => {
            const persistedItem = persistedItems[index];
            expect(persistedItem.productId).toBe(originalItem.productId);
            expect(persistedItem.name).toBe(originalItem.name);
            expect(persistedItem.price).toBe(originalItem.price);
            expect(persistedItem.quantity).toBe(originalItem.quantity);
            expect(persistedItem.imageUrl).toBe(originalItem.imageUrl);
          });

          // Simulate page reload by clearing store and restoring from localStorage
          store.clearCart();
          
          // Restore items from persisted state (simulating rehydration)
          persistedItems.forEach((item: CartItem) => {
            store.addItem(
              {
                productId: item.productId,
                name: item.name,
                price: item.price,
                imageUrl: item.imageUrl,
              },
              item.quantity
            );
          });

          // Verify restored state matches original state
          const restoredTotalPrice = store.getTotalPrice();
          const restoredTotalItems = store.getTotalItems();

          expect(restoredTotalPrice).toBe(originalTotalPrice);
          expect(restoredTotalItems).toBe(originalTotalItems);
          expect(store.items).toHaveLength(originalItems.length);

          return true;
        }),
        defaultPropertyTestConfig
      );
    }
  );
});
