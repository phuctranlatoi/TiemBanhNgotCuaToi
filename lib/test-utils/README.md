# Test Utilities

This directory contains testing utilities, fixtures, and property-based testing generators for the Bakery E-commerce Website project.

## Files

### `index.tsx`

Custom render function and re-exports from React Testing Library. Use this for all component tests.

**Usage:**

```typescript
import { render, screen } from '@/lib/test-utils';

test('renders component', () => {
  render(<MyComponent />);
  expect(screen.getByText('Hello')).toBeInTheDocument();
});
```

### `fixtures.ts`

Mock data for common entities (products, orders, users, etc.). Use these for consistent test data.

**Usage:**

```typescript
import { mockProduct, mockOrder } from '@/lib/test-utils/fixtures';

test('displays product', () => {
  render(<ProductCard product={mockProduct} />);
  expect(screen.getByText(mockProduct.name)).toBeInTheDocument();
});
```

### `property-generators.ts`

Fast-check arbitraries for generating random test data in property-based tests.

**Usage:**

```typescript
import * as fc from 'fast-check';
import {
  productArbitrary,
  cartArbitrary,
} from '@/lib/test-utils/property-generators';

test('property test', () => {
  fc.assert(
    fc.property(productArbitrary, (product) => {
      // Test property holds for all generated products
      expect(product.price).toBeGreaterThan(0);
    })
  );
});
```

### `property-test-helpers.ts`

Helper functions and configuration for property-based testing.

**Usage:**

```typescript
import {
  formatPropertyTest,
  defaultPropertyTestConfig,
} from '@/lib/test-utils/property-test-helpers';

test(
  formatPropertyTest('bakery-ecommerce-website', 3, 'Cart State Consistency'),
  () => {
    fc.assert(
      fc.property(cartArbitrary, (cart) => {
        // Test implementation
      }),
      defaultPropertyTestConfig
    );
  }
);
```

## Testing Guidelines

### Unit Tests

- Place unit tests next to the code they test with `.test.ts` or `.test.tsx` extension
- Use descriptive test names that explain what is being tested
- Test specific examples, edge cases, and error conditions
- Use fixtures for consistent test data

### Property-Based Tests

- Use `.property.test.ts` extension for property tests
- Run 25 iterations by default (configured in `defaultPropertyTestConfig`) for faster execution
- Use the format: `formatPropertyTest(feature, propertyNumber, propertyName)`
- Link to requirements using comments: `// Validates: Requirements X.Y`

### Example Test Structure

**Unit Test:**

```typescript
import { render, screen } from '@/lib/test-utils';
import { mockProduct } from '@/lib/test-utils/fixtures';
import ProductCard from '@/components/products/ProductCard';

describe('ProductCard', () => {
  it('displays product name and price', () => {
    render(<ProductCard product={mockProduct} />);

    expect(screen.getByText(mockProduct.name)).toBeInTheDocument();
    expect(screen.getByText(/350,000/)).toBeInTheDocument();
  });

  it('shows "NEW" badge for new products', () => {
    render(<ProductCard product={{ ...mockProduct, isNew: true }} />);

    expect(screen.getByText('NEW')).toBeInTheDocument();
  });
});
```

**Property Test:**

```typescript
import * as fc from 'fast-check';
import {
  formatPropertyTest,
  defaultPropertyTestConfig,
} from '@/lib/test-utils/property-test-helpers';
import { cartArbitrary } from '@/lib/test-utils/property-generators';
import { calculateCartTotal } from '@/lib/cart';

describe('Cart Calculations', () => {
  it(
    formatPropertyTest('bakery-ecommerce-website', 3, 'Cart State Consistency'),
    () => {
      // Validates: Requirements 3.2
      fc.assert(
        fc.property(cartArbitrary, (cart) => {
          const total = calculateCartTotal(cart);
          const expectedTotal = cart.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
          );

          expect(total).toBe(expectedTotal);
        }),
        defaultPropertyTestConfig
      );
    }
  );
});
```

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run with coverage
npm run test:coverage

# Run only property-based tests
npm run test:properties
```

## Coverage Requirements

- Minimum 80% coverage for branches, functions, lines, and statements
- Configured in `jest.config.ts`
