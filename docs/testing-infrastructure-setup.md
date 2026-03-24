# Testing Infrastructure Setup - Task 1.1

## Overview

This document summarizes the testing infrastructure setup completed for the Bakery E-commerce Website project.

## Completed Setup

### 1. Dependencies Installed

**Unit Testing:**

- `jest` - Testing framework
- `jest-environment-jsdom` - DOM environment for React component tests
- `@testing-library/react` - React component testing utilities
- `@testing-library/jest-dom` - Custom DOM matchers
- `@testing-library/user-event` - User interaction simulation
- `@types/jest` - TypeScript type definitions

**Property-Based Testing:**

- `fast-check` - Property-based testing library for JavaScript/TypeScript

### 2. Configuration Files

**jest.config.ts**

- Configured with `next/jest` for Next.js 16+ compatibility
- Set up jsdom test environment
- Configured module path aliases (`@/*`)
- Set coverage thresholds (80% for all metrics)
- Defined test file patterns
- Configured coverage collection from source directories

**jest.setup.ts**

- Imports `@testing-library/jest-dom` for custom matchers
- Global test setup file

### 3. Test Utilities Created

**lib/test-utils/index.tsx**

- Custom render function for React components
- Re-exports all React Testing Library utilities
- Extensible for adding global providers

**lib/test-utils/fixtures.ts**

- Mock data for all major entities:
  - Products
  - Categories
  - Cart items
  - Orders
  - Users
  - Blog posts
- Consistent test data across the test suite

**lib/test-utils/property-generators.ts**

- fast-check arbitraries for generating random test data:
  - Product generators
  - Cart generators
  - Order generators
  - Vietnamese-specific generators (names, addresses, phone numbers)
  - Price and currency generators
  - Search query generators
  - Viewport size generators

**lib/test-utils/property-test-helpers.ts**

- Default property test configuration (100 iterations minimum)
- Helper functions for running property tests
- Test name formatting utilities
- Counterexample debugging helpers

**lib/test-utils/README.md**

- Comprehensive documentation for test utilities
- Usage examples for all utilities
- Testing guidelines and best practices

### 4. NPM Scripts Added

```json
{
  "test": "jest",
  "test:watch": "jest --watch",
  "test:coverage": "jest --coverage",
  "test:properties": "jest --testPathPatterns=\\.property\\.test\\."
}
```

### 5. Verification Tests Created

\***\*tests**/setup-verification.test.tsx\*\*

- Unit test examples verifying Jest and React Testing Library setup
- Tests component rendering
- Tests custom matchers from jest-dom

\***\*tests**/setup-verification.property.test.ts\*\*

- Property-based test examples verifying fast-check setup
- Tests basic arithmetic properties
- Tests price calculations
- Tests cart item generation
- Tests product data generation
- Verifies 100+ iterations run

### 6. Documentation Created

**TESTING.md**

- Comprehensive testing guide
- Unit testing examples
- Property-based testing examples
- Best practices and common pitfalls
- Debugging guidance
- CI/CD integration notes

**lib/test-utils/README.md**

- Test utilities documentation
- Usage examples for all utilities
- Testing guidelines

**docs/testing-infrastructure-setup.md** (this file)

- Setup summary and verification

## Verification Results

All tests pass successfully:

```
Test Suites: 2 passed, 2 total
Tests:       8 passed, 8 total
Snapshots:   0 total
```

### Unit Tests (3 tests)

✅ Component rendering
✅ Text content finding
✅ Custom matchers from jest-dom

### Property Tests (5 tests)

✅ Basic arithmetic properties
✅ Price calculations are non-negative
✅ Cart item quantities are positive
✅ Products have required fields
✅ Minimum 100 iterations verified

## Next.js 16+ Compatibility

The setup follows Next.js 16+ testing guidelines:

- Uses `next/jest.js` for configuration
- Compatible with App Router
- Handles Server Components (note: async Server Components require E2E tests)
- Auto-mocks stylesheets, images, and fonts
- Loads environment variables
- Configures SWC transforms

## Coverage Configuration

Minimum 80% coverage required for:

- Branches
- Functions
- Lines
- Statements

Coverage excludes:

- Type definitions (\*.d.ts)
- Node modules
- Next.js build output (.next/)
- Configuration files

## File Structure

```
├── __tests__/
│   ├── setup-verification.test.tsx
│   └── setup-verification.property.test.ts
├── lib/
│   └── test-utils/
│       ├── index.tsx
│       ├── fixtures.ts
│       ├── property-generators.ts
│       ├── property-test-helpers.ts
│       └── README.md
├── docs/
│   └── testing-infrastructure-setup.md
├── jest.config.ts
├── jest.setup.ts
└── TESTING.md
```

## Requirements Validation

✅ **Requirement 1.1**: Testing infrastructure set up

- Jest configured with Next.js 16+ support
- React Testing Library installed and configured
- fast-check installed and configured
- Test utilities and fixtures created
- Coverage reporting configured
- All verification tests passing

## Usage Examples

### Running Tests

```bash
# Run all tests
npm test

# Watch mode
npm run test:watch

# With coverage
npm run test:coverage

# Only property tests
npm run test:properties
```

### Writing a Unit Test

```typescript
import { render, screen } from '@/lib/test-utils';
import { mockProduct } from '@/lib/test-utils/fixtures';

test('displays product name', () => {
  render(<ProductCard product={mockProduct} />);
  expect(screen.getByText(mockProduct.name)).toBeInTheDocument();
});
```

### Writing a Property Test

```typescript
import * as fc from 'fast-check';
import {
  formatPropertyTest,
  defaultPropertyTestConfig,
} from '@/lib/test-utils/property-test-helpers';
import { cartArbitrary } from '@/lib/test-utils/property-generators';

test(
  formatPropertyTest('bakery-ecommerce-website', 3, 'Cart State Consistency'),
  () => {
    fc.assert(
      fc.property(cartArbitrary, (cart) => {
        const total = calculateTotal(cart);
        expect(total).toBeGreaterThanOrEqual(0);
      }),
      defaultPropertyTestConfig
    );
  }
);
```

## Notes

- The testing infrastructure is ready for implementing all subsequent tasks
- Property tests are configured to run minimum 100 iterations as per design spec
- Test utilities provide Vietnamese-specific generators for localized testing
- Coverage thresholds will be enforced as features are implemented
- All tests follow the format specified in the design document

## References

- Design Document: `.kiro/specs/bakery-ecommerce-website/design.md`
- Requirements: `.kiro/specs/bakery-ecommerce-website/requirements.md`
- Tasks: `.kiro/specs/bakery-ecommerce-website/tasks.md`
- Next.js Testing Guide: `node_modules/next/dist/docs/01-app/02-guides/testing/jest.md`
