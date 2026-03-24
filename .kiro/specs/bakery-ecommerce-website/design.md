# Bakery E-commerce Website - Design Document

## Overview

This design document outlines the technical architecture for a professional bakery e-commerce website tailored for the Vietnamese market. The system will provide a seamless shopping experience for customers purchasing bakery products online, with full support for Vietnamese payment methods, shipping options, and cultural preferences.

### System Goals

- Provide an elegant, minimalist user interface optimized for bakery product presentation
- Enable fast, intuitive product browsing and purchasing for Vietnamese customers
- Support multiple Vietnamese payment methods (COD, bank transfer, e-wallets)
- Integrate with local delivery services for fresh bakery products
- Deliver SEO-optimized content to drive organic traffic
- Ensure responsive design across all devices (mobile-first approach)

### Key Stakeholders

- Customers: Vietnamese consumers purchasing bakery products online
- Store Administrators: Managing products, orders, and content
- Content Creators: Publishing blog articles and product descriptions

### Success Criteria

- Page load time under 3 seconds on 3G connections
- Mobile-responsive design with 100% functionality on devices
- Support for 100+ concurrent users
- SEO score above 90 on Lighthouse
- Successful integration with Vietnamese payment gateways

## Architecture

### High-Level Architecture

The system follows a serverless architecture pattern using Firebase as the backend infrastructure, with Next.js providing server-side rendering for optimal SEO and performance.

```
┌─────────────────────────────────────────────────────────────┐
│                        Client Layer                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Desktop    │  │    Tablet    │  │    Mobile    │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                   Next.js Application                        │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Pages (SSR/SSG)                                     │   │
│  │  - Home, Products, Product Detail, Cart, Checkout   │   │
│  │  - About, Blog, Contact, Policy Pages               │   │
│  └──────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  React Components                                    │   │
│  │  - ProductCard, Cart, SearchBar, Navigation         │   │
│  └──────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  State Management (React Context/Zustand)           │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                   Firebase Services                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  Firestore   │  │    Auth      │  │   Storage    │      │
│  │  (Database)  │  │ (User Mgmt)  │  │   (Images)   │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│  ┌──────────────┐  ┌──────────────┐                        │
│  │   Hosting    │  │  Functions   │                        │
│  │  (Deploy)    │  │  (Serverless)│                        │
│  └──────────────┘  └──────────────┘                        │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                  Third-Party Integrations                    │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ Google Maps  │  │  VNPay/MoMo  │  │ Zalo/Messenger│     │
│  │     API      │  │  Payment API │  │   Live Chat   │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│  ┌──────────────┐  ┌──────────────┐                        │
│  │  Ahamove/    │  │   Social     │                        │
│  │  Grab API    │  │   Media      │                        │
│  └──────────────┘  └──────────────┘                        │
└─────────────────────────────────────────────────────────────┘
```

### Technology Stack

#### Frontend

- **Framework**: Next.js 14+ (React 18+)
  - Rationale: Server-side rendering for SEO, automatic code splitting, optimized performance
  - Features: App Router, Server Components, Image Optimization
- **Styling**: Tailwind CSS 3+
  - Rationale: Rapid UI development, consistent design system, responsive utilities
  - Custom theme for pastel bakery colors
- **State Management**: Zustand or React Context API
  - Rationale: Lightweight, simple API for cart and user state
- **Form Handling**: React Hook Form + Zod
  - Rationale: Performance, validation, TypeScript support

#### Backend (Serverless)

- **Database**: Firebase Firestore
  - Rationale: Real-time updates, scalable NoSQL, no server management
  - Collections: products, orders, users, blog_posts, categories
- **Authentication**: Firebase Authentication
  - Rationale: Secure, supports email/password and social login
- **Storage**: Firebase Storage
  - Rationale: CDN-backed image storage, automatic optimization
- **Functions**: Firebase Cloud Functions (Node.js)
  - Rationale: Serverless compute for order processing, payment webhooks

#### Third-Party Services

- **Maps**: Google Maps JavaScript API
- **Payment**: VNPay API, MoMo API (sandbox for development)
- **Live Chat**: Zalo Official Account (ZOA) SDK, Facebook Messenger Plugin
- **Analytics**: Google Analytics 4
- **SEO**: Next.js built-in SEO, structured data (JSON-LD)

### Deployment Strategy

- **Hosting**: Firebase Hosting (or Vercel for Next.js optimization)
- **CDN**: Automatic via Firebase/Vercel
- **Environment**: Development, Staging, Production
- **CI/CD**: GitHub Actions for automated testing and deployment

## Components and Interfaces

### Frontend Component Structure

```
src/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Homepage
│   ├── products/
│   │   ├── page.tsx            # Products listing
│   │   └── [id]/
│   │       └── page.tsx        # Product detail
│   ├── cart/
│   │   └── page.tsx            # Shopping cart
│   ├── checkout/
│   │   └── page.tsx            # Checkout flow
│   ├── blog/
│   │   ├── page.tsx            # Blog listing
│   │   └── [slug]/
│   │       └── page.tsx        # Blog post
│   ├── about/
│   │   └── page.tsx            # About us
│   ├── contact/
│   │   └── page.tsx            # Contact page
│   └── policies/
│       ├── shipping/
│       ├── returns/
│       ├── privacy/
│       └── shopping-guide/
├── components/
│   ├── layout/
│   │   ├── Header.tsx          # Navigation, search, cart icon
│   │   ├── Footer.tsx          # Links, social media, policies
│   │   └── MobileNav.tsx       # Mobile navigation drawer
│   ├── products/
│   │   ├── ProductCard.tsx     # Product display card
│   │   ├── ProductGrid.tsx     # Grid layout for products
│   │   ├── ProductFilter.tsx   # Category and price filters
│   │   ├── ProductSort.tsx     # Sort dropdown
│   │   └── ProductSearch.tsx   # Search functionality
│   ├── cart/
│   │   ├── CartItem.tsx        # Individual cart item
│   │   ├── CartSummary.tsx     # Price summary
│   │   └── CartDrawer.tsx      # Slide-out cart
│   ├── checkout/
│   │   ├── CheckoutForm.tsx    # Customer information
│   │   ├── PaymentMethod.tsx   # Payment selection
│   │   └── ShippingMethod.tsx  # Delivery options
│   ├── common/
│   │   ├── Button.tsx          # Reusable button
│   │   ├── Input.tsx           # Form input
│   │   ├── Modal.tsx           # Modal dialog
│   │   ├── Loading.tsx         # Loading spinner
│   │   └── ImageWithFallback.tsx # Optimized image
│   └── integrations/
│       ├── GoogleMap.tsx       # Maps integration
│       ├── LiveChat.tsx        # Zalo/Messenger chat
│       └── SocialLinks.tsx     # Social media icons
├── lib/
│   ├── firebase/
│   │   ├── config.ts           # Firebase initialization
│   │   ├── firestore.ts        # Firestore helpers
│   │   ├── auth.ts             # Authentication helpers
│   │   └── storage.ts          # Storage helpers
│   ├── api/
│   │   ├── products.ts         # Product API calls
│   │   ├── orders.ts           # Order API calls
│   │   ├── payment.ts          # Payment integration
│   │   └── shipping.ts         # Shipping calculation
│   └── utils/
│       ├── currency.ts         # VND formatting
│       ├── validation.ts       # Form validation schemas
│       └── seo.ts              # SEO helpers
├── store/
│   ├── cartStore.ts            # Cart state management
│   └── userStore.ts            # User state management
└── types/
    ├── product.ts              # Product types
    ├── order.ts                # Order types
    └── user.ts                 # User types
```

### Key Component Interfaces

#### ProductCard Component

```typescript
interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: number;
    imageUrl: string;
    category: string;
    isNew?: boolean;
    isBestSeller?: boolean;
  };
  onAddToCart: (productId: string) => void;
  onQuickView?: (productId: string) => void;
}
```

#### Cart Store Interface

```typescript
interface CartStore {
  items: CartItem[];
  addItem: (product: Product, quantity: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
  specialInstructions?: string;
}
```

### API Endpoints (Firebase Functions)

#### Product APIs

- `GET /api/products` - List products with filtering and sorting
  - Query params: category, sortBy, order, limit, offset
- `GET /api/products/:id` - Get product details
- `GET /api/products/search` - Search products
  - Query params: q (search query)

#### Order APIs

- `POST /api/orders` - Create new order
- `GET /api/orders/:id` - Get order details
- `GET /api/orders/user/:userId` - Get user's order history
- `PATCH /api/orders/:id/status` - Update order status (admin)

#### Payment APIs

- `POST /api/payment/vnpay/create` - Create VNPay payment URL
- `POST /api/payment/vnpay/callback` - Handle VNPay callback
- `POST /api/payment/momo/create` - Create MoMo payment
- `POST /api/payment/momo/callback` - Handle MoMo callback

#### Shipping APIs

- `POST /api/shipping/calculate` - Calculate shipping fee
  - Body: address, weight, deliveryType
- `POST /api/shipping/ahamove/create` - Create Ahamove delivery order

#### Blog APIs

- `GET /api/blog/posts` - List blog posts
- `GET /api/blog/posts/:slug` - Get blog post by slug

## Data Models

### Firestore Collections Structure

#### Products Collection

```typescript
interface Product {
  id: string; // Auto-generated document ID
  name: string; // Product name
  slug: string; // URL-friendly slug
  description: string; // Detailed description
  price: number; // Price in VND
  originalPrice?: number; // Original price (for discounts)
  category: string; // Category ID reference
  categoryName: string; // Denormalized for quick access
  images: string[]; // Array of image URLs
  thumbnail: string; // Main thumbnail URL

  // Product details
  ingredients: string[]; // List of ingredients
  allergens: string[]; // Allergen warnings
  origin: string; // Product origin
  weight: number; // Weight in grams
  servingSize?: string; // e.g., "6-8 người"

  // Storage and usage
  storageInstructions: string; // How to store
  usageInstructions: string; // How to use/serve
  shelfLife: string; // e.g., "3 ngày"

  // Inventory
  inStock: boolean; // Availability
  stockQuantity: number; // Current stock

  // Metadata
  isNew: boolean; // New product flag
  isBestSeller: boolean; // Best seller flag
  isFeatured: boolean; // Featured on homepage
  tags: string[]; // Search tags

  // SEO
  metaTitle?: string;
  metaDescription?: string;

  // Timestamps
  createdAt: Timestamp;
  updatedAt: Timestamp;

  // Stats
  viewCount: number;
  orderCount: number;
  rating?: number; // Average rating
  reviewCount?: number;
}
```

#### Categories Collection

```typescript
interface Category {
  id: string;
  name: string; // e.g., "Bánh kem sinh nhật"
  slug: string;
  description: string;
  imageUrl: string;
  icon?: string; // Icon name or URL
  order: number; // Display order
  isActive: boolean;
  productCount: number; // Denormalized count
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

#### Orders Collection

```typescript
interface Order {
  id: string;
  orderNumber: string; // Human-readable order number

  // Customer information
  customerId?: string; // User ID if logged in
  customerInfo: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    ward: string; // Phường/Xã
    district: string; // Quận/Huyện
    city: string; // Tỉnh/Thành phố
    notes?: string; // Delivery notes
  };

  // Order items
  items: OrderItem[];

  // Pricing
  subtotal: number; // Sum of items
  shippingFee: number;
  discount: number;
  total: number;

  // Payment
  paymentMethod: 'COD' | 'BANK_TRANSFER' | 'MOMO' | 'VNPAY' | 'ZALOPAY';
  paymentStatus: 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';
  paymentTransactionId?: string;

  // Shipping
  shippingMethod: 'EXPRESS' | 'STANDARD';
  shippingProvider?: string; // e.g., "Ahamove", "Grab"
  trackingNumber?: string;
  estimatedDelivery?: Timestamp;

  // Status
  status:
    | 'PENDING'
    | 'CONFIRMED'
    | 'PREPARING'
    | 'SHIPPING'
    | 'DELIVERED'
    | 'CANCELLED';
  statusHistory: StatusUpdate[];

  // Timestamps
  createdAt: Timestamp;
  updatedAt: Timestamp;
  deliveredAt?: Timestamp;
  cancelledAt?: Timestamp;

  // Notes
  adminNotes?: string;
  cancellationReason?: string;
}

interface OrderItem {
  productId: string;
  productName: string; // Denormalized
  productImage: string; // Denormalized
  price: number; // Price at time of order
  quantity: number;
  subtotal: number;
  specialInstructions?: string;
}

interface StatusUpdate {
  status: string;
  timestamp: Timestamp;
  note?: string;
  updatedBy?: string; // Admin user ID
}
```

#### Users Collection

```typescript
interface User {
  id: string; // Firebase Auth UID
  email: string;
  displayName: string;
  phoneNumber?: string;
  photoURL?: string;

  // Saved addresses
  addresses: Address[];
  defaultAddressId?: string;

  // Preferences
  favoriteProducts: string[]; // Product IDs

  // Metadata
  role: 'CUSTOMER' | 'ADMIN';
  isActive: boolean;

  // Stats
  totalOrders: number;
  totalSpent: number;

  // Timestamps
  createdAt: Timestamp;
  lastLoginAt: Timestamp;
  updatedAt: Timestamp;
}

interface Address {
  id: string;
  label: string; // e.g., "Nhà riêng", "Văn phòng"
  fullName: string;
  phone: string;
  address: string;
  ward: string;
  district: string;
  city: string;
  isDefault: boolean;
}
```

#### BlogPosts Collection

```typescript
interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string; // Short summary
  content: string; // Full HTML content
  featuredImage: string;

  // Categorization
  category: string; // e.g., "Mẹo làm bánh", "Xu hướng"
  tags: string[];

  // SEO
  metaTitle: string;
  metaDescription: string;

  // Author
  authorId: string;
  authorName: string; // Denormalized

  // Status
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  publishedAt?: Timestamp;

  // Stats
  viewCount: number;

  // Timestamps
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

### Firestore Indexes

Required composite indexes for efficient queries:

```javascript
// Products collection
{
  collection: "products",
  fields: [
    { fieldPath: "category", order: "ASCENDING" },
    { fieldPath: "price", order: "ASCENDING" }
  ]
}

{
  collection: "products",
  fields: [
    { fieldPath: "category", order: "ASCENDING" },
    { fieldPath: "createdAt", order: "DESCENDING" }
  ]
}

{
  collection: "products",
  fields: [
    { fieldPath: "category", order: "ASCENDING" },
    { fieldPath: "orderCount", order: "DESCENDING" }
  ]
}

{
  collection: "products",
  fields: [
    { fieldPath: "inStock", order: "ASCENDING" },
    { fieldPath: "isFeatured", order: "DESCENDING" }
  ]
}

// Orders collection
{
  collection: "orders",
  fields: [
    { fieldPath: "customerId", order: "ASCENDING" },
    { fieldPath: "createdAt", order: "DESCENDING" }
  ]
}

{
  collection: "orders",
  fields: [
    { fieldPath: "status", order: "ASCENDING" },
    { fieldPath: "createdAt", order: "DESCENDING" }
  ]
}
```

### Data Access Patterns

#### Product Listing with Filters

```typescript
// Query: Get products by category, sorted by price (low to high)
const productsRef = collection(db, 'products');
const q = query(
  productsRef,
  where('category', '==', categoryId),
  where('inStock', '==', true),
  orderBy('price', 'asc'),
  limit(20)
);
```

#### Order History

```typescript
// Query: Get user's orders, most recent first
const ordersRef = collection(db, 'orders');
const q = query(
  ordersRef,
  where('customerId', '==', userId),
  orderBy('createdAt', 'desc'),
  limit(10)
);
```

#### Featured Products for Homepage

```typescript
// Query: Get featured products
const productsRef = collection(db, 'products');
const q = query(
  productsRef,
  where('isFeatured', '==', true),
  where('inStock', '==', true),
  limit(8)
);
```

### Sitemap

```
Home (/)
├── Products (/products)
│   ├── Category: Birthday Cakes (/products?category=birthday-cakes)
│   ├── Category: Bread (/products?category=bread)
│   ├── Category: Snack Cakes (/products?category=snack-cakes)
│   ├── Category: Seasonal Cakes (/products?category=seasonal-cakes)
│   └── Product Detail (/products/[slug])
├── About Us (/about)
├── Blog (/blog)
│   └── Blog Post (/blog/[slug])
├── Contact (/contact)
├── Cart (/cart)
├── Checkout (/checkout)
│   └── Order Confirmation (/checkout/success)
├── Account (/account)
│   ├── Profile (/account/profile)
│   ├── Orders (/account/orders)
│   │   └── Order Detail (/account/orders/[id])
│   └── Addresses (/account/addresses)
├── Policies
│   ├── Shipping Policy (/policies/shipping)
│   ├── Return & Refund Policy (/policies/returns)
│   ├── Privacy Policy (/policies/privacy)
│   └── Shopping Guide (/policies/shopping-guide)
└── Admin (Protected)
    ├── Dashboard (/admin)
    ├── Products Management (/admin/products)
    ├── Orders Management (/admin/orders)
    ├── Blog Management (/admin/blog)
    └── Settings (/admin/settings)
```

### Wireframes

#### Homepage Wireframe (Text-based)

```
┌─────────────────────────────────────────────────────────────┐
│  [Logo]              [Search Bar]        [Cart] [Account]   │
│  Navigation: Home | Products | Blog | About | Contact       │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                     HERO SECTION                             │
│  ┌───────────────────────────────────────────────────────┐  │
│  │                                                         │  │
│  │     [Large Hero Image - Fresh Bakery Products]        │  │
│  │                                                         │  │
│  │     "Bánh Ngọt Tươi Mỗi Ngày"                         │  │
│  │     Handcrafted with Love                              │  │
│  │                                                         │  │
│  │     [CTA: Đặt Hàng Ngay] [CTA: Xem Sản Phẩm]         │  │
│  │                                                         │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│              FEATURED CATEGORIES                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  [Icon]  │  │  [Icon]  │  │  [Icon]  │  │  [Icon]  │   │
│  │  Bánh    │  │  Bánh    │  │  Bánh    │  │  Bánh    │   │
│  │  Sinh    │  │  Mì      │  │  Ngọt    │  │  Theo    │   │
│  │  Nhật    │  │          │  │          │  │  Mùa     │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│              BEST SELLERS                                    │
│  Sản Phẩm Bán Chạy                    [View All →]         │
│  ┌────────┐  ┌────────┐  ┌────────┐  ┌────────┐           │
│  │ [Img]  │  │ [Img]  │  │ [Img]  │  │ [Img]  │           │
│  │        │  │        │  │        │  │        │           │
│  │ Name   │  │ Name   │  │ Name   │  │ Name   │           │
│  │ 150k   │  │ 200k   │  │ 180k   │  │ 220k   │           │
│  │ [Cart] │  │ [Cart] │  │ [Cart] │  │ [Cart] │           │
│  └────────┘  └────────┘  └────────┘  └────────┘           │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│              NEW ARRIVALS                                    │
│  Sản Phẩm Mới                         [View All →]         │
│  ┌────────┐  ┌────────┐  ┌────────┐  ┌────────┐           │
│  │ [NEW]  │  │ [NEW]  │  │ [NEW]  │  │ [NEW]  │           │
│  │ [Img]  │  │ [Img]  │  │ [Img]  │  │ [Img]  │           │
│  │ Name   │  │ Name   │  │ Name   │  │ Name   │           │
│  │ 180k   │  │ 250k   │  │ 190k   │  │ 280k   │           │
│  │ [Cart] │  │ [Cart] │  │ [Cart] │  │ [Cart] │           │
│  └────────┘  └────────┘  └────────┘  └────────┘           │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│              ABOUT US SECTION                                │
│  ┌──────────────┐  ┌────────────────────────────────────┐  │
│  │              │  │  Về Chúng Tôi                      │  │
│  │  [Image]     │  │                                    │  │
│  │  Bakery      │  │  Với hơn X năm kinh nghiệm...     │  │
│  │  Interior    │  │  Chúng tôi cam kết mang đến...    │  │
│  │              │  │                                    │  │
│  │              │  │  [CTA: Tìm Hiểu Thêm]             │  │
│  └──────────────┘  └────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│              BLOG SECTION                                    │
│  Tin Tức & Mẹo Làm Bánh                [View All →]        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │  [Image]     │  │  [Image]     │  │  [Image]     │     │
│  │              │  │              │  │              │     │
│  │  Blog Title  │  │  Blog Title  │  │  Blog Title  │     │
│  │  Excerpt...  │  │  Excerpt...  │  │  Excerpt...  │     │
│  │  [Read More] │  │  [Read More] │  │  [Read More] │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                      FOOTER                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │ About Us     │  │ Customer     │  │ Follow Us    │     │
│  │ - Our Story  │  │ - Shipping   │  │ [FB] [IG]    │     │
│  │ - Contact    │  │ - Returns    │  │ [TikTok]     │     │
│  │              │  │ - Privacy    │  │              │     │
│  │              │  │ - Guide      │  │ [Live Chat]  │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│                                                              │
│  © 2024 Bakery Name. All rights reserved.                  │
└─────────────────────────────────────────────────────────────┘
```

#### Product Detail Page Wireframe

```
┌─────────────────────────────────────────────────────────────┐
│  [Logo]              [Search Bar]        [Cart] [Account]   │
│  Navigation: Home | Products | Blog | About | Contact       │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  Breadcrumb: Home > Products > Birthday Cakes > [Product]   │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  PRODUCT DETAIL                                              │
│  ┌──────────────────────┐  ┌──────────────────────────────┐│
│  │                      │  │  Bánh Kem Sinh Nhật Dâu     ││
│  │                      │  │  ⭐⭐⭐⭐⭐ (24 reviews)      ││
│  │   [Main Product      │  │                              ││
│  │    Image]            │  │  350,000 VNĐ                ││
│  │                      │  │  ̶4̶0̶0̶,̶0̶0̶0̶ ̶V̶N̶Đ̶  (-12%)      ││
│  │                      │  │                              ││
│  │                      │  │  [NEW] [BEST SELLER]        ││
│  ├──────────────────────┤  │                              ││
│  │ [Thumb] [Thumb]      │  │  Mô tả ngắn:                ││
│  │ [Thumb] [Thumb]      │  │  Bánh kem tươi với dâu...   ││
│  └──────────────────────┘  │                              ││
│                             │  Số lượng: [- 1 +]          ││
│                             │                              ││
│                             │  [🛒 Thêm Vào Giỏ]          ││
│                             │  [💳 Mua Ngay]              ││
│                             │                              ││
│                             │  📦 Còn hàng                ││
│                             │  🚚 Giao hàng: 2-4 giờ      ││
│                             │  ✓ Đổi trả trong 24h        ││
│                             └──────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  PRODUCT INFORMATION TABS                                    │
│  [Mô Tả] [Thành Phần] [Bảo Quản] [Đánh Giá]                │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  Mô Tả Chi Tiết:                                      │  │
│  │                                                         │  │
│  │  Bánh kem sinh nhật dâu tươi được làm từ...          │  │
│  │                                                         │  │
│  │  Thông tin sản phẩm:                                  │  │
│  │  • Khối lượng: 1kg                                    │  │
│  │  • Phục vụ: 6-8 người                                 │  │
│  │  • Xuất xứ: Việt Nam                                  │  │
│  │                                                         │  │
│  │  Thành phần:                                          │  │
│  │  • Bột mì, trứng, đường, bơ, kem tươi, dâu tây...   │  │
│  │                                                         │  │
│  │  ⚠️ Lưu ý: Sản phẩm chứa gluten, trứng, sữa          │  │
│  │                                                         │  │
│  │  Hướng dẫn bảo quản:                                  │  │
│  │  • Bảo quản trong tủ lạnh ở 2-4°C                    │  │
│  │  • Sử dụng trong vòng 3 ngày                         │  │
│  │  • Để ở nhiệt độ phòng 30 phút trước khi dùng       │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  RELATED PRODUCTS                                            │
│  Sản Phẩm Liên Quan                                         │
│  ┌────────┐  ┌────────┐  ┌────────┐  ┌────────┐           │
│  │ [Img]  │  │ [Img]  │  │ [Img]  │  │ [Img]  │           │
│  │ Name   │  │ Name   │  │ Name   │  │ Name   │           │
│  │ Price  │  │ Price  │  │ Price  │  │ Price  │           │
│  └────────┘  └────────┘  └────────┘  └────────┘           │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                      FOOTER                                  │
│  [Same as homepage footer]                                   │
└─────────────────────────────────────────────────────────────┘
```

### UI/UX Design Guidelines

#### Design Philosophy

The bakery e-commerce website follows a premium, modern, minimalist aesthetic that creates an "appetizing" feeling. The design emphasizes:

- Warmth and trustworthiness through soft, natural colors
- Cleanliness and sophistication through generous whitespace
- Product-first approach with high-quality imagery
- Subtle elegance without excessive ornamentation

#### Color Palette (Premium Bakery Theme)

```
Background Colors:
- Milk White: #FDFDFD (primary background)
- Soft Beige: #F5F5DC (alternative background)

Text Colors:
- Dark Chocolate Brown: #3E2723 (primary text)
- Charcoal Black: #212121 (headings)
- Medium Gray: #6B6B6B (secondary text)
- Muted Gray: #999999 (tertiary text)

Accent Colors:
- Golden Yellow: #D4AF37 (CTA buttons, highlights)
- Warm Pastel Pink: #FFD1DC (secondary accents, badges)

Supporting Colors:
- Soft Brown: #D4A574 (borders, dividers)
- Light Peach: #FFD7BE (hover states)
- Cream White: #FFF8F0 (cards, sections)

Status Colors:
- Success: #4CAF50
- Warning: #FF9800
- Error: #F44336
- Info: #2196F3
```

#### Typography

```
Font Families:
- Headings: 'Playfair Display' or 'Playball' (elegant serif for artisan feel)
- Body: 'Roboto', 'Montserrat', or 'Open Sans' (modern, clean sans-serif)
- Vietnamese Support: Full diacritics support required

Font Sizes:
- H1: 48px (mobile: 32px) - Hero titles
- H2: 36px (mobile: 28px) - Section headings
- H3: 28px (mobile: 24px) - Subsection headings
- H4: 24px (mobile: 20px) - Card titles
- Body: 16px - Main content
- Small: 14px - Captions, labels
- Tiny: 12px - Fine print

Font Weights:
- Light: 300 (decorative text)
- Regular: 400 (body text)
- Medium: 500 (emphasis)
- Semibold: 600 (buttons, labels)
- Bold: 700 (headings)

Line Heights:
- Headings: 1.2
- Body: 1.6
- Buttons: 1.4
```

#### Spacing & Layout

```
Container Max Width: 1280px
Grid System: 12-column responsive grid with generous whitespace
Column Gap: 24px (desktop), 16px (mobile)
Row Gap: 32px (desktop), 24px (mobile)

Spacing Scale (Tailwind-based):
- xs: 4px (tight spacing)
- sm: 8px (compact spacing)
- md: 16px (default spacing)
- lg: 24px (comfortable spacing)
- xl: 32px (generous spacing)
- 2xl: 48px (section spacing)
- 3xl: 64px (large section spacing)
- 4xl: 96px (hero spacing)

Border Radius:
- Small: 4px (buttons, inputs)
- Medium: 8px (cards, images)
- Large: 12px (modals, large cards)
- Full: 9999px (pills, badges)

Whitespace Philosophy:
- Prioritize generous whitespace to highlight products
- Use asymmetric layouts for visual interest
- Maintain breathing room around all elements
- Avoid cluttered designs
```

#### Interactive Elements

````
Buttons:
- Primary: Golden yellow (#D4AF37) background, dark text, hover lift + shadow
- Secondary: Outline style with golden border, hover fill with golden background
- Tertiary: Pastel pink (#FFD1DC) background, hover darken
- Icon buttons: Subtle hover scale (1.05), circular or rounded
- Padding: 12px 32px (large), 8px 24px (medium), 6px 16px (small)
- Border Radius: 4px (slightly rounded)
- Transition: all 0.3s ease

Cards (Product Cards):
- Background: White (#FFFFFF) or Cream (#FFF8F0)
- Border: 1px solid rgba(0,0,0,0.06) or none
- Shadow (default): 0 2px 8px rgba(0,0,0,0.06)
- Shadow (hover): 0 8px 24px rgba(0,0,0,0.12) with lift (translateY: -4px)
- Border Radius: 8px
- Transition: all 0.3s ease
- Padding: 16px

Images:
- Hover: Slight zoom (scale: 1.05) with overflow hidden
- Loading: Skeleton placeholder with shimmer animation
- Lazy loading: Enabled for all product images
- Aspect Ratio: 4:3 for product cards, 16:9 for hero images
- Object Fit: cover

Icons:
- Style: Line icons (thin stroke, 1.5-2px)
- Size: 20px (small), 24px (medium), 32px (large)
- Color: Matches text color or accent color
- Hover: Subtle scale or color change

Forms:
- Input Border: 1px solid #E0E0E0
- Input Focus: Border color changes to golden (#D4AF37), subtle shadow
- Input Padding: 12px 16px
- Input Border Radius: 4px
- Label: Above input, 14px, medium weight

Hover Effects:
- Smooth transitions (0.3s ease)
- Subtle lift effects for cards
- Color changes for text links
- Scale effects for icons and buttons
- No jarring or excessive animations
```ading for performance
````

## Correctness Properties

_A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees._

### Property 1: Responsive Design Adaptation

_For any_ viewport size (mobile: 320-767px, tablet: 768-1023px, desktop: 1024px+), when the website is rendered, all content SHALL be properly displayed without horizontal scrolling and interactive elements SHALL remain accessible.

**Validates: Requirements 2.3**

### Property 2: Product Search Relevance

_For any_ search query string, when a user searches for products, all returned results SHALL contain the search term in either the product name, description, category, or tags (case-insensitive).

**Validates: Requirements 3.1**

### Property 3: Cart State Consistency

_For any_ sequence of cart operations (add, remove, update quantity), the cart total price SHALL equal the sum of (item price × quantity) for all items, and the item count SHALL equal the sum of all quantities.

**Validates: Requirements 3.2**

### Property 4: Cart Persistence Round-Trip

_For any_ cart state, when saved to localStorage and then retrieved, the restored cart SHALL contain the same products with the same quantities and prices.

**Validates: Requirements 7.2**

### Property 5: Product Data Completeness

_For any_ product in the database, it SHALL have all required fields populated: name, price (> 0), description, category, at least one image URL, ingredients list, storage instructions, and allergen information.

**Validates: Requirements 4.1**

### Property 6: Category Filtering Correctness

_For any_ category filter selection, all returned products SHALL belong to the selected category, and no products from other categories SHALL be included in the results.

**Validates: Requirements 4.3**

### Property 7: Price Sorting Correctness

_For any_ product list sorted by price (ascending or descending), each product's price SHALL be less than or equal to (ascending) or greater than or equal to (descending) the next product's price in the list.

**Validates: Requirements 4.4**

### Property 8: Date Sorting Correctness

_For any_ product list sorted by newest, each product's creation date SHALL be greater than or equal to the next product's creation date in the list.

**Validates: Requirements 4.4**

### Property 9: Shipping Fee Calculation Consistency

_For any_ order with the same delivery address, weight, and shipping method, the calculated shipping fee SHALL always be the same value.

**Validates: Requirements 5.3**

### Property 10: Order Data Round-Trip

_For any_ order object, when written to Firestore and then read back, the retrieved order SHALL contain identical customer information, items, pricing, payment method, and shipping details.

**Validates: Requirements 7.3**

### Property 11: Authentication State Management

_For any_ user, after successful login, the authentication state SHALL persist until explicit logout, and after logout, all subsequent requests SHALL be unauthenticated.

**Validates: Requirements 7.4**

### Property 12: Image Storage Round-Trip

_For any_ image file uploaded to Firebase Storage, the returned URL SHALL point to an accessible image that can be retrieved and displayed.

**Validates: Requirements 7.5**

### Property 13: Payment Request Format Validation

_For any_ payment request sent to VNPay or MoMo, the request SHALL contain all required fields (amount, order ID, return URL) in the correct format specified by the payment gateway API documentation.

**Validates: Requirements 7.6**

### Property 14: Composite Query Correctness

_For any_ product query combining category filter and price sorting, the results SHALL satisfy both the category filter condition AND the price sorting order simultaneously.

**Validates: Requirements 7.1**

### Property 15: Search Result Ordering Stability

_For any_ identical search query executed multiple times with the same database state, the order of results SHALL be consistent across all executions.

**Validates: Requirements 3.1**

## Error Handling

### Client-Side Error Handling

#### Network Errors

```typescript
// Retry logic for failed requests
const fetchWithRetry = async (
  url: string,
  options: RequestInit,
  retries = 3
) => {
  try {
    const response = await fetch(url, options);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response;
  } catch (error) {
    if (retries > 0) {
      await delay(1000);
      return fetchWithRetry(url, options, retries - 1);
    }
    throw error;
  }
};
```

**Error Scenarios:**

- Network timeout: Display "Kết nối mạng không ổn định. Vui lòng thử lại."
- Server error (5xx): Display "Hệ thống đang bảo trì. Vui lòng thử lại sau."
- Not found (404): Redirect to 404 page with helpful navigation

#### Form Validation Errors

```typescript
// Validation schema example
const checkoutSchema = z.object({
  fullName: z.string().min(2, 'Tên phải có ít nhất 2 ký tự'),
  phone: z.string().regex(/^(0|\+84)[0-9]{9}$/, 'Số điện thoại không hợp lệ'),
  email: z.string().email('Email không hợp lệ'),
  address: z.string().min(10, 'Địa chỉ phải chi tiết hơn'),
});
```

**Display Strategy:**

- Inline validation: Show errors below each field
- Summary: Display error count at top of form
- Prevent submission: Disable submit button until valid

#### Cart Errors

- Out of stock: "Sản phẩm này hiện đã hết hàng"
- Quantity limit: "Số lượng tối đa cho sản phẩm này là X"
- Price change: "Giá sản phẩm đã thay đổi. Vui lòng kiểm tra lại giỏ hàng."

### Server-Side Error Handling

#### Firebase Firestore Errors

```typescript
try {
  const docRef = await addDoc(collection(db, 'orders'), orderData);
  return docRef.id;
} catch (error) {
  if (error.code === 'permission-denied') {
    throw new Error('Bạn không có quyền thực hiện thao tác này');
  } else if (error.code === 'unavailable') {
    throw new Error('Dịch vụ tạm thời không khả dụng');
  } else {
    console.error('Firestore error:', error);
    throw new Error('Đã xảy ra lỗi. Vui lòng thử lại');
  }
}
```

#### Authentication Errors

```typescript
// Firebase Auth error handling
const handleAuthError = (error: FirebaseError) => {
  switch (error.code) {
    case 'auth/user-not-found':
      return 'Tài khoản không tồn tại';
    case 'auth/wrong-password':
      return 'Mật khẩu không chính xác';
    case 'auth/email-already-in-use':
      return 'Email đã được sử dụng';
    case 'auth/weak-password':
      return 'Mật khẩu phải có ít nhất 6 ký tự';
    case 'auth/invalid-email':
      return 'Email không hợp lệ';
    case 'auth/too-many-requests':
      return 'Quá nhiều lần thử. Vui lòng thử lại sau';
    default:
      return 'Đã xảy ra lỗi. Vui lòng thử lại';
  }
};
```

#### Payment Gateway Errors

```typescript
// VNPay/MoMo error handling
const handlePaymentError = (responseCode: string) => {
  const errorMessages = {
    '07': 'Giao dịch bị nghi ngờ gian lận',
    '09': 'Thẻ chưa đăng ký dịch vụ',
    '10': 'Xác thực thông tin thẻ không thành công',
    '11': 'Đã hết hạn chờ thanh toán',
    '12': 'Thẻ bị khóa',
    '13': 'Sai mật khẩu xác thực',
    '24': 'Giao dịch bị hủy',
    '51': 'Tài khoản không đủ số dư',
    '65': 'Vượt quá giới hạn giao dịch',
    '75': 'Ngân hàng đang bảo trì',
    '99': 'Giao dịch thất bại',
  };

  return errorMessages[responseCode] || 'Thanh toán không thành công';
};
```

#### Order Processing Errors

- Inventory check failure: Roll back cart, notify user
- Payment verification failure: Mark order as pending, send notification
- Shipping calculation failure: Use default rate, log for review

### Error Logging and Monitoring

```typescript
// Error logging service
const logError = async (error: Error, context: Record<string, any>) => {
  const errorLog = {
    message: error.message,
    stack: error.stack,
    context,
    timestamp: new Date(),
    userAgent: navigator.userAgent,
    url: window.location.href,
  };

  // Log to Firebase or external service
  await addDoc(collection(db, 'error_logs'), errorLog);

  // Send to monitoring service (e.g., Sentry)
  if (process.env.NODE_ENV === 'production') {
    // Sentry.captureException(error, { extra: context });
  }
};
```

### Graceful Degradation

- **Images fail to load**: Show placeholder with product name
- **Search unavailable**: Show all products with category filter
- **Payment gateway down**: Offer COD as fallback
- **Live chat unavailable**: Show contact form
- **Maps API fails**: Show text address with copy button

## Testing Strategy

### Dual Testing Approach

This project will employ both unit testing and property-based testing to ensure comprehensive coverage:

- **Unit tests**: Verify specific examples, edge cases, error conditions, and integration points
- **Property tests**: Verify universal properties across all inputs through randomized testing

Both approaches are complementary and necessary. Unit tests catch concrete bugs in specific scenarios, while property tests verify general correctness across a wide range of inputs.

### Testing Tools and Frameworks

#### Unit Testing

- **Framework**: Jest (for Node.js/React components)
- **React Testing**: React Testing Library
- **E2E Testing**: Playwright or Cypress
- **Coverage Target**: Minimum 80% code coverage

#### Property-Based Testing

- **Framework**: fast-check (JavaScript/TypeScript property-based testing library)
- **Configuration**: Minimum 100 iterations per property test
- **Integration**: Run alongside unit tests in CI/CD pipeline

### Property-Based Test Implementation

Each correctness property defined in this document MUST be implemented as a property-based test. Each test MUST:

1. Run at least 100 iterations with randomized inputs
2. Include a comment tag referencing the design property
3. Use the format: `// Feature: bakery-ecommerce-website, Property {number}: {property_text}`

Example property test structure:

```typescript
import fc from 'fast-check';

// Feature: bakery-ecommerce-website, Property 3: Cart State Consistency
describe('Cart State Consistency', () => {
  it('cart total equals sum of item prices times quantities', () => {
    fc.assert(
      fc.property(
        fc.array(productArbitrary, { minLength: 1, maxLength: 10 }),
        fc.array(fc.integer({ min: 1, max: 10 })),
        (products, quantities) => {
          const cart = new Cart();
          products.forEach((product, i) => {
            cart.addItem(product, quantities[i]);
          });

          const expectedTotal = products.reduce(
            (sum, product, i) => sum + product.price * quantities[i],
            0
          );

          expect(cart.getTotalPrice()).toBe(expectedTotal);
        }
      ),
      { numRuns: 100 }
    );
  });
});
```

### Unit Test Coverage

#### Component Tests

- **ProductCard**: Rendering, add to cart action, image loading
- **Cart**: Add/remove items, quantity updates, price calculations
- **SearchBar**: Input handling, search submission, debouncing
- **CheckoutForm**: Form validation, submission, error display
- **PaymentMethod**: Selection, payment gateway integration

#### Integration Tests

- **Product Listing Flow**: Filter → Sort → Display
- **Checkout Flow**: Cart → Customer Info → Payment → Confirmation
- **Authentication Flow**: Login → Protected Routes → Logout
- **Search Flow**: Query → Results → Product Detail

#### API Tests

- **Product APIs**: CRUD operations, filtering, sorting, search
- **Order APIs**: Creation, retrieval, status updates
- **Payment APIs**: Request formatting, callback handling
- **Shipping APIs**: Fee calculation, delivery order creation

### E2E Test Scenarios

1. **Complete Purchase Flow**
   - Browse products → Add to cart → Checkout → Payment → Confirmation
   - Verify order appears in user's order history
   - Verify order appears in admin dashboard

2. **Product Search and Filter**
   - Search for product → Apply category filter → Sort by price
   - Verify results match all criteria

3. **Responsive Design**
   - Test critical flows on mobile, tablet, desktop viewports
   - Verify navigation, cart, checkout work on all devices

4. **Error Recovery**
   - Simulate network failure during checkout
   - Verify cart state persists after page refresh
   - Verify user can complete order after retry

### Performance Testing

- **Lighthouse CI**: Run on every deployment
  - Performance score > 90
  - SEO score > 90
  - Accessibility score > 90
  - Best Practices score > 90

- **Load Testing**: Simulate concurrent users
  - 100 concurrent users browsing products
  - 50 concurrent checkout processes
  - Response time < 2 seconds for 95th percentile

### Security Testing

- **Authentication**: Test unauthorized access to protected routes
- **Input Validation**: Test SQL injection, XSS attempts (though Firestore mitigates)
- **Payment Security**: Verify no sensitive data stored client-side
- **CORS**: Verify API endpoints only accept requests from allowed origins

### Test Data Management

#### Fixtures

```typescript
// Product fixtures
export const mockProducts = [
  {
    id: 'prod-1',
    name: 'Bánh Kem Dâu',
    price: 350000,
    category: 'birthday-cakes',
    inStock: true,
    // ... other fields
  },
  // ... more products
];

// Order fixtures
export const mockOrders = [
  {
    id: 'order-1',
    orderNumber: 'ORD-2024-0001',
    customerId: 'user-1',
    // ... other fields
  },
];
```

#### Generators for Property Tests

```typescript
// Arbitrary generators for fast-check
const productArbitrary = fc.record({
  id: fc.uuid(),
  name: fc.string({ minLength: 5, maxLength: 50 }),
  price: fc.integer({ min: 10000, max: 1000000 }),
  category: fc.constantFrom(
    'birthday-cakes',
    'bread',
    'snack-cakes',
    'seasonal-cakes'
  ),
  inStock: fc.boolean(),
  stockQuantity: fc.integer({ min: 0, max: 100 }),
});

const cartItemArbitrary = fc.record({
  productId: fc.uuid(),
  quantity: fc.integer({ min: 1, max: 10 }),
  price: fc.integer({ min: 10000, max: 1000000 }),
});
```

### Continuous Integration

```yaml
# GitHub Actions workflow example
name: Test Suite

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm ci

      - name: Run unit tests
        run: npm test -- --coverage

      - name: Run property-based tests
        run: npm run test:properties

      - name: Run E2E tests
        run: npm run test:e2e

      - name: Lighthouse CI
        run: npm run lighthouse:ci

      - name: Upload coverage
        uses: codecov/codecov-action@v3
```

### Test Maintenance

- Review and update tests when requirements change
- Remove obsolete tests for deprecated features
- Refactor tests to reduce duplication
- Keep test execution time under 5 minutes for unit tests
- Run E2E tests on staging environment before production deployment

## Third-Party Integration Details

### Google Maps Integration

**Purpose**: Display store location on Contact page

**Implementation**:

```typescript
// components/integrations/GoogleMap.tsx
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';

const StoreMap = () => {
  const storeLocation = {
    lat: 10.7769, // Example: Ho Chi Minh City coordinates
    lng: 106.7009
  };

  return (
    <LoadScript googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}>
      <GoogleMap
        mapContainerStyle={{ width: '100%', height: '400px' }}
        center={storeLocation}
        zoom={15}
      >
        <Marker position={storeLocation} />
      </GoogleMap>
    </LoadScript>
  );
};
```

**Configuration**:

- API Key: Stored in environment variables
- Restrictions: HTTP referrer restrictions for security
- Billing: Enable billing account for production use

### VNPay Payment Integration

**Purpose**: Enable online payment via Vietnamese banks

**Flow**:

1. User selects VNPay payment method
2. System creates payment request with order details
3. User redirected to VNPay gateway
4. User completes payment on bank website
5. VNPay redirects back with payment result
6. System verifies payment and updates order status

**Implementation**:

```typescript
// lib/api/payment.ts
import crypto from 'crypto';

export const createVNPayPaymentUrl = (order: Order) => {
  const vnpUrl = process.env.VNPAY_URL;
  const vnpTmnCode = process.env.VNPAY_TMN_CODE;
  const vnpHashSecret = process.env.VNPAY_HASH_SECRET;
  const returnUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/checkout/vnpay-return`;

  const params = {
    vnp_Version: '2.1.0',
    vnp_Command: 'pay',
    vnp_TmnCode: vnpTmnCode,
    vnp_Amount: order.total * 100, // VNPay uses smallest currency unit
    vnp_CreateDate: formatDate(new Date()),
    vnp_CurrCode: 'VND',
    vnp_IpAddr: '127.0.0.1',
    vnp_Locale: 'vn',
    vnp_OrderInfo: `Thanh toan don hang ${order.orderNumber}`,
    vnp_OrderType: 'other',
    vnp_ReturnUrl: returnUrl,
    vnp_TxnRef: order.orderNumber,
  };

  // Sort params and create signature
  const sortedParams = sortObject(params);
  const signData = new URLSearchParams(sortedParams).toString();
  const hmac = crypto.createHmac('sha512', vnpHashSecret);
  const signed = hmac.update(Buffer.from(signData, 'utf-8')).digest('hex');

  return `${vnpUrl}?${signData}&vnp_SecureHash=${signed}`;
};
```

**Security**:

- HMAC SHA512 signature verification
- IP whitelist for callback URLs
- Secure hash secret stored in environment variables

### MoMo E-Wallet Integration

**Purpose**: Enable payment via MoMo digital wallet

**Flow**:

1. User selects MoMo payment
2. System creates MoMo payment request
3. User scans QR code or redirected to MoMo app
4. User confirms payment in MoMo app
5. MoMo sends IPN (Instant Payment Notification) to webhook
6. System verifies and updates order status

**Implementation**:

```typescript
// lib/api/payment.ts
export const createMoMoPayment = async (order: Order) => {
  const partnerCode = process.env.MOMO_PARTNER_CODE;
  const accessKey = process.env.MOMO_ACCESS_KEY;
  const secretKey = process.env.MOMO_SECRET_KEY;
  const redirectUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/checkout/momo-return`;
  const ipnUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/api/payment/momo/ipn`;

  const requestId = `${order.orderNumber}-${Date.now()}`;
  const orderId = order.orderNumber;
  const orderInfo = `Thanh toan don hang ${order.orderNumber}`;
  const amount = order.total.toString();
  const requestType = 'captureWallet';

  // Create signature
  const rawSignature = `accessKey=${accessKey}&amount=${amount}&extraData=&ipnUrl=${ipnUrl}&orderId=${orderId}&orderInfo=${orderInfo}&partnerCode=${partnerCode}&redirectUrl=${redirectUrl}&requestId=${requestId}&requestType=${requestType}`;
  const signature = crypto
    .createHmac('sha256', secretKey)
    .update(rawSignature)
    .digest('hex');

  const requestBody = {
    partnerCode,
    accessKey,
    requestId,
    amount,
    orderId,
    orderInfo,
    redirectUrl,
    ipnUrl,
    requestType,
    extraData: '',
    lang: 'vi',
    signature,
  };

  const response = await fetch(
    'https://test-payment.momo.vn/v2/gateway/api/create',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestBody),
    }
  );

  return response.json();
};
```

### Zalo Official Account (ZOA) Integration

**Purpose**: Live chat support for customers

**Implementation**:

```typescript
// components/integrations/LiveChat.tsx
'use client';

import { useEffect } from 'react';

export const ZaloChat = () => {
  useEffect(() => {
    // Load Zalo SDK
    const script = document.createElement('script');
    script.src = 'https://sp.zalo.me/plugins/sdk.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div
      className="zalo-chat-widget"
      data-oaid={process.env.NEXT_PUBLIC_ZALO_OA_ID}
      data-welcome-message="Xin chào! Chúng tôi có thể giúp gì cho bạn?"
      data-autopopup="0"
      data-width="350"
      data-height="420"
    />
  );
};
```

**Configuration**:

- Register Official Account on Zalo for Business
- Get OA ID from Zalo dashboard
- Configure auto-reply messages
- Set business hours for chat availability

### Facebook Messenger Integration

**Purpose**: Alternative live chat channel

**Implementation**:

```typescript
// components/integrations/MessengerChat.tsx
'use client';

import { useEffect } from 'react';

export const MessengerChat = () => {
  useEffect(() => {
    // Load Facebook SDK
    window.fbAsyncInit = function() {
      FB.init({
        xfbml: true,
        version: 'v18.0'
      });
    };

    const script = document.createElement('script');
    script.src = 'https://connect.facebook.net/vi_VN/sdk/xfbml.customerchat.js';
    script.async = true;
    script.defer = true;
    script.crossOrigin = 'anonymous';
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <>
      <div id="fb-root" />
      <div
        className="fb-customerchat"
        attribution="setup_tool"
        page_id={process.env.NEXT_PUBLIC_FB_PAGE_ID}
        theme_color="#D4A574"
        logged_in_greeting="Xin chào! Chúng tôi có thể giúp gì cho bạn?"
        logged_out_greeting="Xin chào! Chúng tôi có thể giúp gì cho bạn?"
      />
    </>
  );
};
```

### Ahamove/Grab Delivery Integration

**Purpose**: Express delivery for fresh bakery products

**Implementation** (Ahamove example):

```typescript
// lib/api/shipping.ts
export const createAhamoveOrder = async (order: Order) => {
  const apiKey = process.env.AHAMOVE_API_KEY;
  const apiUrl = process.env.AHAMOVE_API_URL;

  const deliveryOrder = {
    token: apiKey,
    order_time: 0, // Immediate delivery
    path: [
      {
        address: 'Store address', // Store pickup location
        name: 'Bakery Store',
        mobile: '0901234567',
        remarks: 'Pickup bakery order',
      },
      {
        address: order.customerInfo.address,
        name: order.customerInfo.fullName,
        mobile: order.customerInfo.phone,
        remarks: order.customerInfo.notes || '',
      },
    ],
    service_id: 'SGN-BIKE', // Service type
    requests: ['COD'], // Cash on delivery
    payment_method: 'BALANCE',
    remarks: `Order ${order.orderNumber}`,
  };

  const response = await fetch(`${apiUrl}/v1/order/create`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(deliveryOrder),
  });

  return response.json();
};
```

## SEO Strategy

### On-Page SEO

#### Meta Tags

```typescript
// app/layout.tsx
export const metadata: Metadata = {
  title: {
    default: 'Bakery Name - Bánh Ngọt Tươi Mỗi Ngày',
    template: '%s | Bakery Name',
  },
  description:
    'Bánh ngọt thủ công, tươi mỗi ngày. Bánh kem sinh nhật, bánh mì, bánh ngọt ăn nhẹ. Giao hàng nhanh tại TP.HCM.',
  keywords: [
    'bánh ngọt',
    'bánh kem sinh nhật',
    'bánh mì',
    'bakery',
    'tiệm bánh',
  ],
  authors: [{ name: 'Bakery Name' }],
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    url: 'https://bakery-domain.com',
    siteName: 'Bakery Name',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Bakery Name - Fresh Bakery Products',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bakery Name - Bánh Ngọt Tươi Mỗi Ngày',
    description: 'Bánh ngọt thủ công, tươi mỗi ngày',
    images: ['/twitter-image.jpg'],
  },
};
```

#### Structured Data (JSON-LD)

```typescript
// components/StructuredData.tsx
export const ProductStructuredData = ({ product }: { product: Product }) => {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.images,
    description: product.description,
    sku: product.id,
    offers: {
      '@type': 'Offer',
      url: `https://bakery-domain.com/products/${product.slug}`,
      priceCurrency: 'VND',
      price: product.price,
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
    },
    aggregateRating: product.rating
      ? {
          '@type': 'AggregateRating',
          ratingValue: product.rating,
          reviewCount: product.reviewCount,
        }
      : undefined,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
};
```

### Blog Content Strategy

**10 SEO-Optimized Blog Article Ideas**:

1. **"Top 10 Mẫu Bánh Kem Sinh Nhật Đẹp Nhất 2024"**
   - Target: "bánh kem sinh nhật đẹp"
   - Focus: Visual showcase, trending designs

2. **"Cách Bảo Quản Bánh Kem Tươi Ngon Lâu Hơn"**
   - Target: "cách bảo quản bánh kem"
   - Focus: Practical tips, storage guide

3. **"5 Loại Bánh Mì Phổ Biến Nhất Việt Nam"**
   - Target: "các loại bánh mì"
   - Focus: Vietnamese bread culture

4. **"Hướng Dẫn Chọn Bánh Sinh Nhật Phù Hợp Với Từng Độ Tuổi"**
   - Target: "chọn bánh sinh nhật"
   - Focus: Age-appropriate designs, flavors

5. **"Xu Hướng Bánh Cưới 2024 - Sang Trọng & Tinh Tế"**
   - Target: "bánh cưới đẹp"
   - Focus: Wedding cake trends

6. **"Bánh Ngọt Ăn Kiêng - Ngon Mà Không Lo Tăng Cân"**
   - Target: "bánh ăn kiêng"
   - Focus: Healthy options, low-calorie

7. **"Câu Chuyện Đằng Sau Những Chiếc Bánh Thủ Công"**
   - Target: "bánh thủ công"
   - Focus: Brand story, craftsmanship

8. **"Mẹo Đặt Bánh Sinh Nhật Online Nhanh Chóng"**
   - Target: "đặt bánh sinh nhật online"
   - Focus: Ordering guide, tips

9. **"Top 5 Hương Vị Bánh Được Yêu Thích Nhất"**
   - Target: "hương vị bánh"
   - Focus: Popular flavors, customer favorites

10. **"Bánh Theo Mùa - Đặc Sản Từng Thời Điểm Trong Năm"**
    - Target: "bánh theo mùa"
    - Focus: Seasonal offerings, limited editions

### Technical SEO

- **Sitemap**: Auto-generated XML sitemap at `/sitemap.xml`
- **Robots.txt**: Configure crawling rules
- **Canonical URLs**: Prevent duplicate content
- **Mobile-First**: Responsive design, mobile-optimized
- **Page Speed**: Image optimization, code splitting, lazy loading
- **HTTPS**: SSL certificate for secure connection
- **URL Structure**: Clean, descriptive URLs (e.g., `/products/banh-kem-dau`)

## Performance Optimization

### Image Optimization

```typescript
// next.config.js
module.exports = {
  images: {
    domains: ['firebasestorage.googleapis.com'],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
};
```

**Strategy**:

- Use Next.js Image component for automatic optimization
- Serve WebP/AVIF formats with fallback
- Lazy load images below the fold
- Use appropriate image sizes for different viewports
- Compress images before upload (max 200KB per image)

### Code Splitting

- Automatic route-based code splitting via Next.js
- Dynamic imports for heavy components
- Lazy load third-party scripts (chat widgets, analytics)

### Caching Strategy

```typescript
// Firebase Firestore caching
const db = getFirestore(app);
enableIndexedDbPersistence(db).catch((err) => {
  if (err.code === 'failed-precondition') {
    console.warn(
      'Multiple tabs open, persistence can only be enabled in one tab'
    );
  } else if (err.code === 'unimplemented') {
    console.warn('Browser does not support persistence');
  }
});
```

**Levels**:

- Browser cache: Static assets (images, CSS, JS)
- Service Worker: Offline support for critical pages
- Firestore cache: Offline data access
- CDN cache: Firebase Hosting automatic CDN

### Bundle Size Optimization

- Tree shaking: Remove unused code
- Minimize dependencies: Use lightweight alternatives
- Code splitting: Load only what's needed
- Compression: Gzip/Brotli compression

**Target Bundle Sizes**:

- Initial JS bundle: < 200KB
- Total page weight: < 1MB
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.5s

## Security Considerations

### Authentication Security

- Firebase Authentication handles password hashing
- Implement rate limiting for login attempts
- Use secure session management
- Enable multi-factor authentication for admin accounts

### Data Security

- Firestore Security Rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Products: Public read, admin write
    match /products/{productId} {
      allow read: if true;
      allow write: if request.auth != null && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'ADMIN';
    }

    // Orders: User can read own orders, admin can read all
    match /orders/{orderId} {
      allow read: if request.auth != null &&
        (resource.data.customerId == request.auth.uid ||
         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'ADMIN');
      allow create: if request.auth != null;
      allow update: if request.auth != null &&
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'ADMIN';
    }

    // Users: Users can read/write own data, admin can read all
    match /users/{userId} {
      allow read: if request.auth != null &&
        (request.auth.uid == userId ||
         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'ADMIN');
      allow write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### Payment Security

- Never store credit card information
- Use HTTPS for all transactions
- Verify payment signatures from gateways
- Implement webhook signature verification
- Log all payment transactions for audit

### Input Validation

- Sanitize all user inputs
- Use Zod schemas for validation
- Prevent XSS attacks
- Validate file uploads (images only, size limits)

### API Security

- Implement rate limiting
- Use CORS restrictions
- Validate API keys and tokens
- Monitor for suspicious activity

## Deployment and DevOps

### Environment Configuration

```bash
# .env.local (development)
NEXT_PUBLIC_FIREBASE_API_KEY=xxx
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=xxx
NEXT_PUBLIC_FIREBASE_PROJECT_ID=xxx
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=xxx
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=xxx
NEXT_PUBLIC_FIREBASE_APP_ID=xxx

NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=xxx
NEXT_PUBLIC_ZALO_OA_ID=xxx
NEXT_PUBLIC_FB_PAGE_ID=xxx

VNPAY_URL=https://sandbox.vnpayment.vn/paymentv2/vpcpay.html
VNPAY_TMN_CODE=xxx
VNPAY_HASH_SECRET=xxx

MOMO_PARTNER_CODE=xxx
MOMO_ACCESS_KEY=xxx
MOMO_SECRET_KEY=xxx

AHAMOVE_API_KEY=xxx
AHAMOVE_API_URL=https://apistg.ahamove.com
```

### Deployment Pipeline

1. **Development**: Local development with Firebase emulators
2. **Staging**: Deploy to staging environment for testing
3. **Production**: Deploy to production after approval

```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm ci

      - name: Run tests
        run: npm test

      - name: Build
        run: npm run build
        env:
          NEXT_PUBLIC_FIREBASE_API_KEY: ${{ secrets.FIREBASE_API_KEY }}
          # ... other env vars

      - name: Deploy to Firebase Hosting
        uses: FirebaseExtended/action-hosting-deploy@v0
        with:
          repoToken: '${{ secrets.GITHUB_TOKEN }}'
          firebaseServiceAccount: '${{ secrets.FIREBASE_SERVICE_ACCOUNT }}'
          channelId: live
          projectId: bakery-project-id
```

### Monitoring and Analytics

- **Google Analytics 4**: Track user behavior, conversions
- **Firebase Performance Monitoring**: Monitor app performance
- **Firebase Crashlytics**: Track errors and crashes
- **Custom Dashboards**: Monitor key metrics (orders, revenue, traffic)

### Backup Strategy

- Firestore automatic backups (daily)
- Export critical data weekly
- Store backups in separate cloud storage
- Test restore procedures quarterly

---

## Appendix

### Glossary

- **COD**: Cash on Delivery - Payment method where customer pays upon receiving goods
- **VNĐ**: Vietnamese Dong - Vietnamese currency
- **SSR**: Server-Side Rendering - Rendering pages on the server for better SEO
- **SSG**: Static Site Generation - Pre-rendering pages at build time
- **CDN**: Content Delivery Network - Distributed network for fast content delivery
- **NoSQL**: Non-relational database - Firestore's database type

### References

- [Next.js Documentation](https://nextjs.org/docs)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [VNPay Integration Guide](https://sandbox.vnpayment.vn/apis/)
- [MoMo Integration Guide](https://developers.momo.vn/)
- [Google Maps JavaScript API](https://developers.google.com/maps/documentation/javascript)
- [fast-check Documentation](https://fast-check.dev/)
