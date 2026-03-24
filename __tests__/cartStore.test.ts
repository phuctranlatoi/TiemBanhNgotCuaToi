/**
 * Unit tests for Cart Store
 * Tests cart operations and computed values
 */

import { useCartStore } from '@/store/cartStore';
import { CartItem } from '@/types/product';

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

describe('Cart Store', () => {
  beforeEach(() => {
    // Clear cart and localStorage before each test
    useCartStore.getState().clearCart();
    localStorageMock.clear();
  });

  describe('addItem', () => {
    it('should add a new item to cart', () => {
      const product: Omit<CartItem, 'quantity'> = {
        productId: '1',
        name: 'Bánh Kem Dâu',
        price: 350000,
        imageUrl: 'https://example.com/cake.jpg',
      };

      useCartStore.getState().addItem(product, 1);

      const items = useCartStore.getState().items;
      expect(items).toHaveLength(1);
      expect(items[0]).toEqual({ ...product, quantity: 1 });
    });

    it('should increase quantity if item already exists', () => {
      const product: Omit<CartItem, 'quantity'> = {
        productId: '1',
        name: 'Bánh Kem Dâu',
        price: 350000,
        imageUrl: 'https://example.com/cake.jpg',
      };

      useCartStore.getState().addItem(product, 2);
      useCartStore.getState().addItem(product, 3);

      const items = useCartStore.getState().items;
      expect(items).toHaveLength(1);
      expect(items[0].quantity).toBe(5);
    });

    it('should add item with default quantity of 1', () => {
      const product: Omit<CartItem, 'quantity'> = {
        productId: '1',
        name: 'Bánh Kem Dâu',
        price: 350000,
        imageUrl: 'https://example.com/cake.jpg',
      };

      useCartStore.getState().addItem(product);

      const items = useCartStore.getState().items;
      expect(items[0].quantity).toBe(1);
    });
  });

  describe('removeItem', () => {
    it('should remove item from cart', () => {
      const product: Omit<CartItem, 'quantity'> = {
        productId: '1',
        name: 'Bánh Kem Dâu',
        price: 350000,
        imageUrl: 'https://example.com/cake.jpg',
      };

      useCartStore.getState().addItem(product, 2);
      useCartStore.getState().removeItem('1');

      const items = useCartStore.getState().items;
      expect(items).toHaveLength(0);
    });

    it('should not affect other items when removing', () => {
      const product1: Omit<CartItem, 'quantity'> = {
        productId: '1',
        name: 'Bánh Kem Dâu',
        price: 350000,
        imageUrl: 'https://example.com/cake1.jpg',
      };

      const product2: Omit<CartItem, 'quantity'> = {
        productId: '2',
        name: 'Bánh Mì',
        price: 25000,
        imageUrl: 'https://example.com/cake2.jpg',
      };

      useCartStore.getState().addItem(product1, 1);
      useCartStore.getState().addItem(product2, 2);
      useCartStore.getState().removeItem('1');

      const items = useCartStore.getState().items;
      expect(items).toHaveLength(1);
      expect(items[0].productId).toBe('2');
    });
  });

  describe('updateQuantity', () => {
    it('should update item quantity', () => {
      const product: Omit<CartItem, 'quantity'> = {
        productId: '1',
        name: 'Bánh Kem Dâu',
        price: 350000,
        imageUrl: 'https://example.com/cake.jpg',
      };

      useCartStore.getState().addItem(product, 2);
      useCartStore.getState().updateQuantity('1', 5);

      const items = useCartStore.getState().items;
      expect(items[0].quantity).toBe(5);
    });

    it('should remove item if quantity is 0', () => {
      const product: Omit<CartItem, 'quantity'> = {
        productId: '1',
        name: 'Bánh Kem Dâu',
        price: 350000,
        imageUrl: 'https://example.com/cake.jpg',
      };

      useCartStore.getState().addItem(product, 2);
      useCartStore.getState().updateQuantity('1', 0);

      const items = useCartStore.getState().items;
      expect(items).toHaveLength(0);
    });

    it('should remove item if quantity is negative', () => {
      const product: Omit<CartItem, 'quantity'> = {
        productId: '1',
        name: 'Bánh Kem Dâu',
        price: 350000,
        imageUrl: 'https://example.com/cake.jpg',
      };

      useCartStore.getState().addItem(product, 2);
      useCartStore.getState().updateQuantity('1', -1);

      const items = useCartStore.getState().items;
      expect(items).toHaveLength(0);
    });
  });

  describe('clearCart', () => {
    it('should remove all items from cart', () => {
      const product1: Omit<CartItem, 'quantity'> = {
        productId: '1',
        name: 'Bánh Kem Dâu',
        price: 350000,
        imageUrl: 'https://example.com/cake1.jpg',
      };

      const product2: Omit<CartItem, 'quantity'> = {
        productId: '2',
        name: 'Bánh Mì',
        price: 25000,
        imageUrl: 'https://example.com/cake2.jpg',
      };

      useCartStore.getState().addItem(product1, 1);
      useCartStore.getState().addItem(product2, 2);
      useCartStore.getState().clearCart();

      const items = useCartStore.getState().items;
      expect(items).toHaveLength(0);
    });
  });

  describe('getTotalPrice', () => {
    it('should return 0 for empty cart', () => {
      const total = useCartStore.getState().getTotalPrice();
      expect(total).toBe(0);
    });

    it('should calculate total price correctly', () => {
      const product1: Omit<CartItem, 'quantity'> = {
        productId: '1',
        name: 'Bánh Kem Dâu',
        price: 350000,
        imageUrl: 'https://example.com/cake1.jpg',
      };

      const product2: Omit<CartItem, 'quantity'> = {
        productId: '2',
        name: 'Bánh Mì',
        price: 25000,
        imageUrl: 'https://example.com/cake2.jpg',
      };

      useCartStore.getState().addItem(product1, 2); // 350000 * 2 = 700000
      useCartStore.getState().addItem(product2, 3); // 25000 * 3 = 75000

      const total = useCartStore.getState().getTotalPrice();
      expect(total).toBe(775000);
    });
  });

  describe('getTotalItems', () => {
    it('should return 0 for empty cart', () => {
      const total = useCartStore.getState().getTotalItems();
      expect(total).toBe(0);
    });

    it('should calculate total items correctly', () => {
      const product1: Omit<CartItem, 'quantity'> = {
        productId: '1',
        name: 'Bánh Kem Dâu',
        price: 350000,
        imageUrl: 'https://example.com/cake1.jpg',
      };

      const product2: Omit<CartItem, 'quantity'> = {
        productId: '2',
        name: 'Bánh Mì',
        price: 25000,
        imageUrl: 'https://example.com/cake2.jpg',
      };

      useCartStore.getState().addItem(product1, 2);
      useCartStore.getState().addItem(product2, 3);

      const total = useCartStore.getState().getTotalItems();
      expect(total).toBe(5);
    });
  });
});
