# Firestore Composite Indexes

This document describes the composite indexes configured for the Bakery E-commerce application's Firestore database.

## Overview

Firestore composite indexes enable efficient queries that filter and sort on multiple fields. These indexes are essential for the application's product filtering, order management, and blog post queries.

## Configuration File

All indexes are defined in `firestore.indexes.json` at the project root. This file is used by Firebase CLI to deploy indexes to your Firestore database.

## Deployed Indexes

### Products Collection (4 indexes)

#### 1. Category + Price (Ascending)

**Purpose**: Filter products by category and sort by price (low to high)

**Use Cases**:

- Product listing page with category filter and price sorting
- "Show me all birthday cakes sorted by price"

**Query Example**:

```typescript
const q = query(
  collection(db, 'products'),
  where('category', '==', 'birthday-cakes'),
  orderBy('price', 'asc'),
  limit(20)
);
```

#### 2. Category + Created Date (Descending)

**Purpose**: Filter products by category and sort by newest first

**Use Cases**:

- "New Arrivals" section filtered by category
- Product listing sorted by "Newest"

**Query Example**:

```typescript
const q = query(
  collection(db, 'products'),
  where('category', '==', 'bread'),
  orderBy('createdAt', 'desc'),
  limit(20)
);
```

#### 3. Category + Order Count (Descending)

**Purpose**: Filter products by category and sort by popularity (best sellers)

**Use Cases**:

- "Best Sellers" section filtered by category
- Product listing sorted by "Most Popular"

**Query Example**:

```typescript
const q = query(
  collection(db, 'products'),
  where('category', '==', 'snack-cakes'),
  orderBy('orderCount', 'desc'),
  limit(20)
);
```

#### 4. In Stock + Featured (Ascending, Descending)

**Purpose**: Get featured products that are in stock

**Use Cases**:

- Homepage featured products section
- Ensuring only available products are highlighted

**Query Example**:

```typescript
const q = query(
  collection(db, 'products'),
  where('inStock', '==', true),
  orderBy('isFeatured', 'desc'),
  limit(8)
);
```

### Orders Collection (2 indexes)

#### 5. Customer ID + Created Date (Descending)

**Purpose**: Get a user's order history sorted by most recent first

**Use Cases**:

- User account order history page
- "My Orders" section

**Query Example**:

```typescript
const q = query(
  collection(db, 'orders'),
  where('customerId', '==', userId),
  orderBy('createdAt', 'desc'),
  limit(10)
);
```

#### 6. Status + Created Date (Descending)

**Purpose**: Filter orders by status and sort by date

**Use Cases**:

- Admin dashboard: view all pending orders
- Admin dashboard: view all orders by status

**Query Example**:

```typescript
const q = query(
  collection(db, 'orders'),
  where('status', '==', 'PENDING'),
  orderBy('createdAt', 'desc'),
  limit(50)
);
```

### Blog Posts Collection (1 index)

#### 7. Status + Published Date (Descending)

**Purpose**: Get published blog posts sorted by newest first

**Use Cases**:

- Blog listing page (public)
- Admin blog management (filter by draft/published)

**Query Example**:

```typescript
const q = query(
  collection(db, 'blog_posts'),
  where('status', '==', 'PUBLISHED'),
  orderBy('publishedAt', 'desc'),
  limit(10)
);
```

## Deployment

### Deploy Indexes to Firebase

To deploy these indexes to your Firebase project:

```bash
firebase deploy --only firestore:indexes
```

### Check Index Build Status

After deployment, indexes need to be built by Firebase. Check the status:

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Navigate to Firestore Database > Indexes
4. Wait for all indexes to show "Enabled" status (can take several minutes)

### Local Development

For local development with the Firebase Emulator:

```bash
firebase emulators:start
```

The emulator will automatically create indexes as needed based on your queries.

## Performance Considerations

### Index Size

- Each index adds storage overhead
- Current configuration: 7 composite indexes (minimal overhead)

### Query Performance

- Indexed queries: O(log n) lookup time
- Without indexes: O(n) scan time
- Critical for collections with 100+ documents

### Cost Implications

- Index storage is billed separately from document storage
- Composite indexes are more expensive than single-field indexes
- Current configuration is optimized for essential queries only

## Maintenance

### Adding New Indexes

If you need to add a new composite index:

1. Add the index definition to `firestore.indexes.json`
2. Deploy using `firebase deploy --only firestore:indexes`
3. Wait for the index to build
4. Update this documentation

### Removing Unused Indexes

To remove an index that's no longer needed:

1. Remove the index definition from `firestore.indexes.json`
2. Deploy the updated configuration
3. The index will be automatically deleted from Firebase

## Testing

Run the index configuration tests:

```bash
npm test -- __tests__/firestore-indexes.test.ts
```

This test suite verifies:

- Valid JSON structure
- All required indexes are present
- Correct field paths and sort orders
- Proper query scope configuration

## Related Documentation

- [Firestore Security Rules](./firestore-security-rules.md)
- [Firebase Configuration](../lib/firebase/config.ts)
- [Design Document](../.kiro/specs/bakery-ecommerce-website/design.md)

## Requirements Validation

**Validates: Requirements 7.1** - Firestore database configuration with composite indexes for efficient queries
