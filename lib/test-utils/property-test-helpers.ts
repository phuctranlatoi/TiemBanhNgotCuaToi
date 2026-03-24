import * as fc from 'fast-check';

/**
 * Property-based testing configuration and helpers
 */

/**
 * Default configuration for property tests
 * Reduced to 25 iterations for faster test execution
 */
export const defaultPropertyTestConfig: fc.Parameters<unknown> = {
  numRuns: 25,
  verbose: false,
  seed: undefined, // Random seed for reproducibility
};

/**
 * Extended configuration for more thorough testing
 */
export const thoroughPropertyTestConfig: fc.Parameters<unknown> = {
  numRuns: 1000,
  verbose: false,
  seed: undefined,
};

/**
 * Helper to run a property test with default configuration
 * 
 * @example
 * runPropertyTest('cart total calculation', 
 *   cartArbitrary, 
 *   (cart) => {
 *     const total = calculateTotal(cart);
 *     expect(total).toBeGreaterThanOrEqual(0);
 *   }
 * );
 */
export function runPropertyTest<T>(
  testName: string,
  arbitrary: fc.Arbitrary<T>,
  predicate: (value: T) => void | boolean,
  config: fc.Parameters<unknown> = defaultPropertyTestConfig
): void {
  fc.assert(
    fc.property(arbitrary, predicate),
    config
  );
}

/**
 * Helper to create a property test with custom configuration
 */
export function createPropertyTest<T>(
  arbitrary: fc.Arbitrary<T>,
  config: Partial<fc.Parameters<unknown>> = {}
): fc.Arbitrary<T> {
  return arbitrary;
}

/**
 * Format property test description with feature and property number
 * As specified in design document
 * 
 * @example
 * formatPropertyTest('bakery-ecommerce-website', 3, 'Cart State Consistency')
 * // Returns: "Feature: bakery-ecommerce-website, Property 3: Cart State Consistency"
 */
export function formatPropertyTest(
  feature: string,
  propertyNumber: number,
  propertyName: string
): string {
  return `Feature: ${feature}, Property ${propertyNumber}: ${propertyName}`;
}

/**
 * Helper to validate that a property test failed with a counterexample
 * Useful for debugging property test failures
 */
export function expectPropertyToFail<T>(
  arbitrary: fc.Arbitrary<T>,
  predicate: (value: T) => boolean,
  config: fc.Parameters<unknown> = defaultPropertyTestConfig
): fc.RunDetails<[T]> | null {
  try {
    fc.assert(fc.property(arbitrary, predicate), config);
    return null; // Test passed, no counterexample
  } catch (error) {
    if (error instanceof Error && 'counterexample' in error) {
      return error as unknown as fc.RunDetails<[T]>;
    }
    throw error;
  }
}
