/**
 * Property-based testing setup verification
 * This test verifies that fast-check is configured correctly
 */

import * as fc from 'fast-check';
import {
  defaultPropertyTestConfig,
  formatPropertyTest,
} from '@/lib/test-utils/property-test-helpers';
import {
  priceArbitrary,
  cartItemArbitrary,
  productArbitrary,
} from '@/lib/test-utils/property-generators';

describe('Property-Based Testing Infrastructure Setup', () => {
  it(formatPropertyTest('setup', 1, 'Basic arithmetic properties'), () => {
    // Property: Adding two positive numbers always produces a larger number
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 1000 }),
        fc.integer({ min: 1, max: 1000 }),
        (a, b) => {
          const sum = a + b;
          return sum > a && sum > b;
        }
      ),
      defaultPropertyTestConfig
    );
  });

  it(formatPropertyTest('setup', 2, 'Price calculations are non-negative'), () => {
    // Property: Prices should always be non-negative
    fc.assert(
      fc.property(priceArbitrary, (price) => {
        expect(price).toBeGreaterThanOrEqual(0);
        return true;
      }),
      defaultPropertyTestConfig
    );
  });

  it(formatPropertyTest('setup', 3, 'Cart item quantities are positive'), () => {
    // Property: Cart items should have positive quantities
    fc.assert(
      fc.property(cartItemArbitrary, (item) => {
        expect(item.quantity).toBeGreaterThan(0);
        expect(item.price).toBeGreaterThan(0);
        return true;
      }),
      defaultPropertyTestConfig
    );
  });

  it(formatPropertyTest('setup', 4, 'Products have required fields'), () => {
    // Property: All generated products should have required fields
    fc.assert(
      fc.property(productArbitrary, (product) => {
        expect(product.id).toBeDefined();
        expect(product.name).toBeDefined();
        expect(product.price).toBeGreaterThan(0);
        expect(product.images.length).toBeGreaterThan(0);
        expect(product.ingredients.length).toBeGreaterThan(0);
        return true;
      }),
      defaultPropertyTestConfig
    );
  });

  it('should run at least 25 iterations', () => {
    let iterationCount = 0;
    
    fc.assert(
      fc.property(fc.integer(), () => {
        iterationCount++;
        return true;
      }),
      defaultPropertyTestConfig
    );

    expect(iterationCount).toBeGreaterThanOrEqual(25);
  });
});
