# Testing Guide

This document provides comprehensive guidance on testing for the Bakery E-commerce Website project.

## Testing Infrastructure

The project uses a dual testing approach:

1. **Unit Testing**: Jest + React Testing Library for component and function tests
2. **Property-Based Testing**: fast-check for testing universal properties across randomized inputs

## Setup

All testing dependencies are installed and configured:

- `jest` - Testing framework
- `@testing-library/react` - React component testing utilities
- `@testing-library/jest-dom` - Custom Jest matchers for DOM assertions
- `@testing-library/user-event` - User interaction simulation
- `jest-environment-jsdom` - DOM environment for tests
- `fast-check` - Property-based testing library
- `@types/jest` - TypeScript types for Jest

## Configuration Files

- `jest.config.ts` - Jest configuration with Next.js integration
- `jest.setup.ts` - Global test setup (imports jest-dom matchers)
- `lib/test-utils/` - Testing utilities, fixtures, and generators

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode (re-runs on file changes)
npm run test:watch

# Run tests with coverage report
npm run test:coverage

# Run only property-based tests
npm run test:properties
```

## Test Organization

### File Naming Conventions

- **Unit tests**: `*.test.ts` or `*.test.tsx`
- **Property tests**: `*.property.test.ts`
- **Test directory**: `__tests__/` in project root or co-located with source files

### Directory Structure

```
__tests__/                          # Root test directory
  setup-verification.test.tsx       # Unit test example
  setup-verification.property.test.ts # Property test example

lib/test-utils/                     # Testing utilities
  index.tsx                         # Custom render function
  fixtures.ts                       # Mock data
  property-generators.ts            # fast-check arbitraries
  property-test-helpers.ts          # Property test helpers
  README.md                         # Test utilities documentation
```

## Writing Unit Tests

### Basic Component Test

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

  it('calls onAddToCart when button is clicked', async () => {
    const onAddToCart = jest.fn();
    render(<ProductCard product={mockProduct} onAddToCart={onAddToCart} />);

    const button = screen.getByRole('button', { name: /add to cart/i });
    await userEvent.click(button);

    expect(onAddToCart).toHaveBeenCalledWith(mockProduct.id);
  });
});
```

### Testing Hooks and State

```typescript
import { renderHook, act } from '@testing-library/react';
import { useCartStore } from '@/store/cartStore';
import { mockProduct } from '@/lib/test-utils/fixtures';

describe('useCartStore', () => {
  it('adds item to cart', () => {
    const { result } = renderHook(() => useCartStore());

    act(() => {
      result.current.addItem(mockProduct, 2);
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].quantity).toBe(2);
  });
});
```

## Writing Property-Based Tests

### Basic Property Test

```typescript
import * as fc from 'fast-check';
import {
  formatPropertyTest,
  defaultPropertyTestConfig,
} from '@/lib/test-utils/property-test-helpers';
import { cartArbitrary } from '@/lib/test-utils/property-generators';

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

### Property Test Format

All property tests MUST follow this format:

1. Use `formatPropertyTest(feature, propertyNumber, propertyName)` for test name
2. Add comment linking to requirements: `// Validates: Requirements X.Y`
3. Run at least 100 iterations (configured in `defaultPropertyTestConfig`)
4. Use arbitraries from `property-generators.ts` for consistent data generation

### Example Property Tests from Design

**Property 3: Cart State Consistency**

```typescript
it(
  formatPropertyTest('bakery-ecommerce-website', 3, 'Cart State Consistency'),
  () => {
    // Validates: Requirements 3.2
    fc.assert(
      fc.property(cartArbitrary, (cart) => {
        const total = getTotalPrice(cart);
        const itemCount = getTotalItems(cart);

        const expectedTotal = cart.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        );
        const expectedCount = cart.reduce(
          (sum, item) => sum + item.quantity,
          0
        );

        expect(total).toBe(expectedTotal);
        expect(itemCount).toBe(expectedCount);
      }),
      defaultPropertyTestConfig
    );
  }
);
```

**Property 5: Product Data Completeness**

```typescript
it(
  formatPropertyTest(
    'bakery-ecommerce-website',
    5,
    'Product Data Completeness'
  ),
  () => {
    // Validates: Requirements 4.1
    fc.assert(
      fc.property(productArbitrary, (product) => {
        expect(product.name).toBeTruthy();
        expect(product.price).toBeGreaterThan(0);
        expect(product.description).toBeTruthy();
        expect(product.category).toBeTruthy();
        expect(product.images.length).toBeGreaterThan(0);
        expect(product.ingredients.length).toBeGreaterThan(0);
        expect(product.storageInstructions).toBeTruthy();
        expect(product.allergens).toBeDefined();
      }),
      defaultPropertyTestConfig
    );
  }
);
```

## Test Utilities

### Custom Render

Use the custom render function from `@/lib/test-utils` instead of importing directly from `@testing-library/react`:

```typescript
import { render, screen } from '@/lib/test-utils';
```

This allows us to add global providers (theme, state, etc.) in one place.

### Fixtures

Use mock data from `fixtures.ts` for consistent test data:

```typescript
import {
  mockProduct,
  mockOrder,
  mockUser,
  mockCartItem,
} from '@/lib/test-utils/fixtures';
```

### Property Generators

Use arbitraries from `property-generators.ts` for property tests:

```typescript
import {
  productArbitrary,
  cartArbitrary,
  orderArbitrary,
  priceArbitrary,
  vietnamesePhoneArbitrary,
} from '@/lib/test-utils/property-generators';
```

## Coverage Requirements

The project enforces minimum 80% coverage for:

- Branches
- Functions
- Lines
- Statements

Coverage is configured in `jest.config.ts` and checked when running `npm run test:coverage`.

### Excluded from Coverage

- Type definition files (`*.d.ts`)
- Node modules
- Next.js build output (`.next/`)
- Coverage reports directory
- Configuration files

## Best Practices

### Unit Tests

1. **Test behavior, not implementation** - Focus on what the component does, not how
2. **Use descriptive test names** - Clearly state what is being tested
3. **Arrange-Act-Assert pattern** - Set up, execute, verify
4. **One assertion per test** - Keep tests focused (when practical)
5. **Use fixtures** - Consistent test data across tests
6. **Test edge cases** - Empty states, error conditions, boundary values

### Property-Based Tests

1. **Test universal properties** - Properties that should hold for ALL inputs
2. **Use appropriate generators** - Match the input domain
3. **Keep properties simple** - One property per test
4. **Link to requirements** - Always add `// Validates: Requirements X.Y`
5. **Run sufficient iterations** - Minimum 100 (configured by default)
6. **Handle counterexamples** - When a test fails, investigate the counterexample

### Common Pitfalls

❌ **Don't test implementation details**

```typescript
// Bad
expect(component.state.count).toBe(1);

// Good
expect(screen.getByText('Count: 1')).toBeInTheDocument();
```

❌ **Don't use brittle selectors**

```typescript
// Bad
expect(container.querySelector('.product-name')).toHaveTextContent('Cake');

// Good
expect(screen.getByRole('heading', { name: /cake/i })).toBeInTheDocument();
```

❌ **Don't forget to clean up**

```typescript
// Bad - side effects persist
localStorage.setItem('cart', '[]');

// Good - cleanup after test
afterEach(() => {
  localStorage.clear();
});
```

## Debugging Tests

### Run a single test file

```bash
npm test -- path/to/test.test.ts
```

### Run tests matching a pattern

```bash
npm test -- --testNamePattern="Cart"
```

### Debug in VS Code

Add to `.vscode/launch.json`:

```json
{
  "type": "node",
  "request": "launch",
  "name": "Jest Debug",
  "program": "${workspaceFolder}/node_modules/.bin/jest",
  "args": ["--runInBand", "--no-cache"],
  "console": "integratedTerminal",
  "internalConsoleOptions": "neverOpen"
}
```

### View property test counterexamples

When a property test fails, fast-check provides a counterexample:

```
Property failed after 42 tests
{ seed: 1234567890, path: "42", endOnFailure: true }
Counterexample: [{ productId: "abc", quantity: -1, price: 0 }]
```

Use this to reproduce and fix the issue.

## CI/CD Integration

Tests run automatically in the CI/CD pipeline:

```yaml
- name: Run unit tests
  run: npm test -- --coverage

- name: Run property-based tests
  run: npm run test:properties
```

## Additional Resources

- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [fast-check Documentation](https://fast-check.dev/)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
