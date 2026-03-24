# TypeScript Types

This directory contains all TypeScript type definitions for the Bakery E-commerce application.

## Structure

- **common.ts** - Common types, enums, and interfaces used across the application
  - Payment methods, statuses
  - Shipping methods
  - Order statuses
  - User roles
  - Blog post statuses
  - Generic API response types

- **product.ts** - Product and category related types
  - Product entity
  - Category entity
  - Cart item
  - Product filters and query parameters

- **order.ts** - Order management types
  - Order entity
  - Order items
  - Customer information
  - Status updates
  - Order creation payloads

- **user.ts** - User and authentication types
  - User entity
  - Address information
  - User profile updates

- **blog.ts** - Blog and content types
  - Blog post entity
  - Blog post creation/update payloads
  - Blog post filters

- **api.ts** - API request/response types
  - Product, order, blog listing responses
  - Shipping calculation
  - Payment integration types
  - Paginated responses

- **index.ts** - Central export file for all types

## Usage

Import types from the central index file:

```typescript
import { Product, Order, User, PaymentMethod, OrderStatus } from '@/types';
```

Or import from specific files:

```typescript
import { Product, Category } from '@/types/product';
import { Order, OrderItem } from '@/types/order';
```

## Requirements Coverage

This implementation satisfies the following requirements:

- **4.1** - Product data models with all required fields
- **5.1** - Order data models with customer information
- **6.1** - User data models with authentication support

## Notes

- All Firestore entities include `Timestamp` types from Firebase
- Enums are used for fixed value sets (payment methods, statuses, etc.)
- API response types follow a consistent structure with `ApiResponse<T>` wrapper
- All types are fully documented with JSDoc comments
