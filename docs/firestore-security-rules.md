# Firestore Security Rules Documentation

## Overview

This document describes the Firestore security rules implemented for the Bakery E-commerce website. The rules follow the principle of least privilege, granting only the minimum necessary permissions to each user role.

**Validates: Requirements 7.4**

## Security Model

### User Roles

- **Public (Unauthenticated)**: Can browse products, categories, and published blog posts
- **Customer (Authenticated)**: Can create orders and manage their own profile
- **Admin**: Full access to all collections and operations

### Helper Functions

```javascript
// Check if user is authenticated
function isAuthenticated() {
  return request.auth != null;
}

// Check if user has admin role
function isAdmin() {
  return isAuthenticated() &&
         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'ADMIN';
}

// Check if user owns the resource
function isOwner(userId) {
  return isAuthenticated() && request.auth.uid == userId;
}
```

## Collection Rules

### Products Collection

**Purpose**: Store bakery product information

**Security Rules**:

- ✅ **Read**: Public access (anyone can browse products)
- 🔒 **Write**: Admin only (create, update, delete products)

**Rationale**: Products are public catalog items that customers need to browse. Only administrators should manage the product inventory.

```javascript
match /products/{productId} {
  allow read: if true;
  allow write: if isAdmin();
}
```

### Categories Collection

**Purpose**: Store product categories

**Security Rules**:

- ✅ **Read**: Public access (anyone can view categories)
- 🔒 **Write**: Admin only (manage categories)

**Rationale**: Categories are used for navigation and filtering. Public read access enables browsing, while admin-only write prevents unauthorized modifications.

```javascript
match /categories/{categoryId} {
  allow read: if true;
  allow write: if isAdmin();
}
```

### Orders Collection

**Purpose**: Store customer orders

**Security Rules**:

- 🔒 **Read**: Owner or admin (users can only see their own orders)
- ✅ **Create**: Authenticated users (any logged-in user can place orders)
- 🔒 **Update**: Admin only (only admins can update order status)
- 🔒 **Delete**: Admin only (only admins can delete orders)

**Rationale**: Orders contain sensitive customer information and should only be visible to the customer who placed the order and administrators. Order status updates are restricted to admins to prevent tampering.

```javascript
match /orders/{orderId} {
  allow read: if isOwner(resource.data.customerId) || isAdmin();
  allow create: if isAuthenticated();
  allow update: if isAdmin();
  allow delete: if isAdmin();
}
```

### Users Collection

**Purpose**: Store user profiles and preferences

**Security Rules**:

- 🔒 **Read**: Owner or admin (users can read their own data, admins can read all)
- 🔒 **Write**: Owner or admin (users can update their own profile, admins can update any)
- 🔒 **Delete**: Admin only (only admins can delete user accounts)

**Rationale**: User data is private and should only be accessible to the user themselves and administrators. This protects personal information while allowing users to manage their own profiles.

```javascript
match /users/{userId} {
  allow read: if isOwner(userId) || isAdmin();
  allow write: if isOwner(userId) || isAdmin();
  allow delete: if isAdmin();
}
```

### Blog Posts Collection

**Purpose**: Store blog articles and content

**Security Rules**:

- ✅ **Read**: Public for published posts, admin for all posts
- 🔒 **Write**: Admin only (create, update, delete blog posts)

**Rationale**: Published blog posts are public content for SEO and customer engagement. Draft posts are only visible to admins. Only administrators can manage blog content.

```javascript
match /blog_posts/{postId} {
  allow read: if resource.data.status == 'PUBLISHED' || isAdmin();
  allow write: if isAdmin();
}
```

## Security Best Practices

### 1. Principle of Least Privilege

Each rule grants only the minimum permissions necessary for the intended functionality.

### 2. Authentication Checks

All sensitive operations require authentication using `isAuthenticated()` helper.

### 3. Role-Based Access Control

Admin operations are protected by checking the user's role in the users collection.

### 4. Data Ownership

Users can only access their own data (orders, profile) unless they are admins.

### 5. Public Content

Only non-sensitive, public-facing content (products, categories, published blogs) is accessible without authentication.

## Testing Security Rules

### Local Testing with Firebase Emulator

```bash
# Start Firebase emulator
firebase emulators:start

# Run security rules tests
npm test -- __tests__/firestore-security-rules.test.ts
```

### Manual Testing Scenarios

1. **Unauthenticated User**:
   - ✅ Can read products and categories
   - ✅ Can read published blog posts
   - ❌ Cannot read orders
   - ❌ Cannot read user profiles
   - ❌ Cannot write to any collection

2. **Authenticated Customer**:
   - ✅ Can read products and categories
   - ✅ Can create orders
   - ✅ Can read their own orders
   - ✅ Can read/write their own profile
   - ❌ Cannot read other users' orders
   - ❌ Cannot update order status
   - ❌ Cannot write products or blog posts

3. **Admin User**:
   - ✅ Can read/write all collections
   - ✅ Can update order status
   - ✅ Can manage products and categories
   - ✅ Can manage blog posts
   - ✅ Can read all user profiles

## Deployment

### Deploy Security Rules

```bash
# Deploy to Firebase
firebase deploy --only firestore:rules

# Verify deployment
firebase firestore:rules:get
```

### Environment-Specific Rules

The same security rules apply to all environments (development, staging, production) to ensure consistent security across deployments.

## Monitoring and Auditing

### Firebase Console

Monitor security rule violations in the Firebase Console under:

- **Firestore** → **Usage** → **Security Rules**

### Logging

Security rule denials are automatically logged by Firebase and can be viewed in:

- **Firestore** → **Usage** → **Requests**

### Regular Audits

- Review security rules quarterly
- Test unauthorized access attempts
- Verify no sensitive data leaks in client-side code
- Monitor for suspicious activity patterns

## Common Issues and Solutions

### Issue: "Missing or insufficient permissions"

**Cause**: User attempting unauthorized operation
**Solution**: Verify user authentication and role before attempting operation

### Issue: Admin check fails

**Cause**: User document doesn't have `role: 'ADMIN'` field
**Solution**: Ensure admin users have the correct role set in their user document

### Issue: Order read fails for owner

**Cause**: Order's `customerId` doesn't match authenticated user's UID
**Solution**: Verify `customerId` is set correctly when creating orders

## References

- [Firebase Security Rules Documentation](https://firebase.google.com/docs/firestore/security/get-started)
- [Security Rules Best Practices](https://firebase.google.com/docs/firestore/security/rules-conditions)
- Design Document: Section "Data Security"
- Requirements: 7.4 (Authentication and Authorization)
