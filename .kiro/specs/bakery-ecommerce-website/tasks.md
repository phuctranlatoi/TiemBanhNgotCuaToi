# Implementation Plan: Bakery E-commerce Website

## Overview

This implementation plan breaks down the development of a comprehensive bakery e-commerce website for the Vietnamese market into discrete, manageable coding tasks. The system uses Next.js 14+ with TypeScript, Firebase backend services, and integrates with Vietnamese payment gateways and delivery services.

The implementation follows an incremental approach, building core functionality first, then adding features progressively with validation checkpoints throughout.

## Tasks

- [x] 1. Project setup and configuration
  - Initialize Next.js 14+ project with TypeScript and App Router
  - Configure Tailwind CSS with custom bakery theme (pastel colors)
  - Set up Firebase project and initialize services (Firestore, Auth, Storage, Functions)
  - Configure environment variables for all services (Firebase, Google Maps, payment gateways)
  - Set up ESLint, Prettier, and Git hooks
  - Create basic folder structure following the design specification
  - _Requirements: 1.1, 2.1, 2.2_

- [x] 1.1 Set up testing infrastructure
  - Install and configure Jest and React Testing Library
  - Install and configure fast-check for property-based testing
  - Create test utilities and fixtures
  - Configure test coverage reporting
  - _Requirements: 1.1_

- [x] 2. Define core TypeScript types and interfaces
  - Create type definitions for Product, Category, Order, User, BlogPost
  - Define CartItem, OrderItem, Address, StatusUpdate interfaces
  - Create enums for payment methods, order status, shipping methods
  - Define API response types and error types
  - _Requirements: 4.1, 5.1, 6.1_

- [x] 3. Firebase configuration and security
  - [x] 3.1 Initialize Firebase client configuration
    - Create Firebase config file with initialization
    - Set up Firestore, Auth, and Storage instances
    - Enable offline persistence for Firestore
    - _Requirements: 7.1, 7.2_

  - [x] 3.2 Configure Firestore security rules
    - Implement security rules for products (public read, admin write)
    - Implement security rules for orders (user owns, admin all)
    - Implement security rules for users (own data, admin read all)
    - Implement security rules for blog posts
    - _Requirements: 7.4_

  - [x] 3.3 Create Firestore composite indexes
    - Create indexes for product filtering and sorting (category + price, category + createdAt, category + orderCount)
    - Create indexes for order queries (customerId + createdAt, status + createdAt)
    - Create indexes for blog posts (status + publishedAt)
    - _Requirements: 7.1_

- [x] 4. Implement state management
  - [x] 4.1 Create cart store with Zustand
    - Implement addItem, removeItem, updateQuantity, clearCart functions
    - Implement getTotalPrice and getTotalItems computed values
    - Add localStorage persistence for cart state
    - _Requirements: 3.2, 7.2_

  - [x] 4.2 Write property test for cart state consistency
    - **Property 3: Cart State Consistency**
    - **Validates: Requirements 3.2**
    - Test that cart total equals sum of (item price × quantity) for all items
    - Test that item count equals sum of all quantities

  - [x] 4.3 Write property test for cart persistence
    - **Property 4: Cart Persistence Round-Trip**
    - **Validates: Requirements 7.2**
    - Test that cart state saved to localStorage and retrieved maintains same products, quantities, and prices

  - [x] 4.4 Create user store with Zustand
    - Implement authentication state management
    - Store user profile data
    - Handle login/logout state updates
    - _Requirements: 7.4_

  - [x] 4.5 Write property test for authentication state management
    - **Property 11: Authentication State Management**
    - **Validates: Requirements 7.4**
    - Test that after login, auth state persists until logout
    - Test that after logout, all requests are unauthenticated

- [ ] 5. Build reusable UI components
  - [x] 5.1 Create common components
    - Implement Button component with variants (primary, secondary, icon)
    - Implement Input component with validation states
    - Implement Modal component with accessibility
    - Implement Loading spinner component
    - Implement ImageWithFallback component with lazy loading
    - _Requirements: 2.1, 2.3_

  - [x] 5.2 Create layout components
    - Implement Header with navigation, search bar, cart icon
    - Implement Footer with links, social media, policy links
    - Implement MobileNav drawer for mobile navigation
    - Create root layout with Header and Footer
    - _Requirements: 1.1, 2.3_

  - [x] 5.3 Write property test for responsive design
    - **Property 1: Responsive Design Adaptation**
    - **Validates: Requirements 2.3**
    - Test that all content displays without horizontal scrolling across viewport sizes (mobile: 320-767px, tablet: 768-1023px, desktop: 1024px+)
    - Test that interactive elements remain accessible on all viewports

- [ ] 6. Implement product data layer
  - [~] 6.1 Create Firestore helper functions for products
    - Implement getProducts with filtering, sorting, pagination
    - Implement getProductById function
    - Implement searchProducts function
    - Implement getProductsByCategory function
    - Implement getFeaturedProducts function
    - _Requirements: 4.1, 4.3, 4.4_

  - [~] 6.2 Write property test for product data completeness
    - **Property 5: Product Data Completeness**
    - **Validates: Requirements 4.1**
    - Test that all products have required fields: name, price > 0, description, category, at least one image, ingredients, storage instructions, allergens

  - [~] 6.3 Write property test for category filtering
    - **Property 6: Category Filtering Correctness**
    - **Validates: Requirements 4.3**
    - Test that filtered products belong only to selected category

  - [~] 6.4 Write property test for price sorting
    - **Property 7: Price Sorting Correctness**
    - **Validates: Requirements 4.4**
    - Test that products sorted by price maintain correct order (ascending/descending)

  - [~] 6.5 Write property test for date sorting
    - **Property 8: Date Sorting Correctness**
    - **Validates: Requirements 4.4**
    - Test that products sorted by newest maintain correct date order

  - [~] 6.6 Write property test for composite queries
    - **Property 14: Composite Query Correctness**
    - **Validates: Requirements 7.1**
    - Test that queries combining category filter and price sorting satisfy both conditions simultaneously

  - [~] 6.7 Create category data functions
    - Implement getCategories function
    - Implement getCategoryById function
    - _Requirements: 4.3_

- [ ] 7. Build product display components
  - [~] 7.1 Create ProductCard component
    - Display product image, name, price, badges (new, best seller)
    - Implement add to cart button
    - Add hover effects and animations
    - _Requirements: 4.1, 4.2_

  - [~] 7.2 Create ProductGrid component
    - Implement responsive grid layout
    - Handle loading states
    - Handle empty states
    - _Requirements: 4.2_

  - [~] 7.3 Create ProductFilter component
    - Implement category filter checkboxes
    - Implement price range filter
    - Handle filter state and updates
    - _Requirements: 4.3_

  - [~] 7.4 Create ProductSort component
    - Implement sort dropdown (price low-high, price high-low, newest, best selling)
    - Handle sort state changes
    - _Requirements: 4.4_

  - [~] 7.5 Create ProductSearch component
    - Implement search input with debouncing
    - Handle search submission
    - Display search suggestions
    - _Requirements: 3.1_

  - [~] 7.6 Write property test for search relevance
    - **Property 2: Product Search Relevance**
    - **Validates: Requirements 3.1**
    - Test that search results contain query term in name, description, category, or tags (case-insensitive)

  - [~] 7.7 Write property test for search result ordering stability
    - **Property 15: Search Result Ordering Stability**
    - **Validates: Requirements 3.1**
    - Test that identical search queries return consistent result ordering

- [ ] 8. Implement product pages
  - [~] 8.1 Create products listing page
    - Integrate ProductGrid, ProductFilter, ProductSort, ProductSearch
    - Implement pagination or infinite scroll
    - Handle loading and error states
    - Add SEO metadata
    - _Requirements: 4.1, 4.2, 4.3, 4.4_

  - [~] 8.2 Create product detail page
    - Display full product information (images, description, ingredients, allergens, storage)
    - Implement image gallery with thumbnails
    - Add quantity selector and add to cart
    - Display related products section
    - Add structured data (JSON-LD) for SEO
    - _Requirements: 4.1, 4.5_

  - [~] 8.3 Write unit tests for product pages
    - Test product listing with filters and sorting
    - Test product detail page rendering
    - Test add to cart functionality
    - _Requirements: 4.1, 4.2_

- [~] 9. Checkpoint - Verify product browsing functionality
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 10. Implement shopping cart functionality
  - [~] 10.1 Create CartItem component
    - Display item image, name, price, quantity
    - Implement quantity update controls
    - Implement remove item button
    - _Requirements: 3.2_

  - [~] 10.2 Create CartSummary component
    - Display subtotal, shipping fee, discount, total
    - Show item count
    - _Requirements: 3.2, 5.3_

  - [~] 10.3 Create CartDrawer component
    - Implement slide-out cart panel
    - Integrate CartItem and CartSummary
    - Add checkout button
    - Handle empty cart state
    - _Requirements: 3.2_

  - [~] 10.4 Create cart page
    - Full cart view with all items
    - Update quantities and remove items
    - Display cart summary
    - Add continue shopping and checkout buttons
    - _Requirements: 3.2_

  - [~] 10.5 Write unit tests for cart components
    - Test cart item rendering and interactions
    - Test cart summary calculations
    - Test cart drawer open/close
    - _Requirements: 3.2_

- [ ] 11. Implement authentication
  - [~] 11.1 Create authentication helper functions
    - Implement signUp with email/password
    - Implement signIn with email/password
    - Implement signOut function
    - Implement password reset
    - Handle Firebase Auth errors with Vietnamese messages
    - _Requirements: 6.1, 7.4_

  - [~] 11.2 Create authentication UI components
    - Create LoginForm component
    - Create SignUpForm component
    - Create PasswordResetForm component
    - Add form validation with Zod
    - _Requirements: 6.1_

  - [~] 11.3 Create authentication pages
    - Create login page
    - Create signup page
    - Create password reset page
    - Add redirects after authentication
    - _Requirements: 6.1_

  - [~] 11.4 Write unit tests for authentication
    - Test login form validation and submission
    - Test signup form validation and submission
    - Test error handling
    - _Requirements: 6.1_

- [ ] 12. Implement checkout flow
  - [~] 12.1 Create CheckoutForm component
    - Implement customer information form (name, email, phone, address)
    - Add address fields (ward, district, city)
    - Implement form validation with Zod
    - Handle saved addresses for logged-in users
    - _Requirements: 5.1, 5.2_

  - [~] 12.2 Create ShippingMethod component
    - Display shipping options (express, standard)
    - Show estimated delivery time
    - Calculate and display shipping fees
    - _Requirements: 5.3_

  - [~] 12.3 Write property test for shipping fee calculation
    - **Property 9: Shipping Fee Calculation Consistency**
    - **Validates: Requirements 5.3**
    - Test that same address, weight, and method always produce same shipping fee

  - [~] 12.4 Create PaymentMethod component
    - Display payment options (COD, Bank Transfer, MoMo, VNPay, ZaloPay)
    - Handle payment method selection
    - Show payment instructions for each method
    - _Requirements: 5.4_

  - [~] 12.5 Create checkout page
    - Integrate CheckoutForm, ShippingMethod, PaymentMethod
    - Display order summary
    - Implement order submission
    - Handle validation errors
    - _Requirements: 5.1, 5.2, 5.3, 5.4_

  - [~] 12.6 Write unit tests for checkout components
    - Test form validation
    - Test shipping method selection
    - Test payment method selection
    - _Requirements: 5.1, 5.2, 5.3, 5.4_

- [ ] 13. Implement order management
  - [~] 13.1 Create order helper functions
    - Implement createOrder function
    - Implement getOrderById function
    - Implement getUserOrders function
    - Implement updateOrderStatus function (admin)
    - Generate unique order numbers
    - _Requirements: 5.5, 6.2_

  - [~] 13.2 Write property test for order data round-trip
    - **Property 10: Order Data Round-Trip**
    - **Validates: Requirements 7.3**
    - Test that order written to Firestore and read back contains identical data

  - [~] 13.3 Create order confirmation page
    - Display order details and order number
    - Show payment instructions if needed
    - Add order tracking information
    - Send confirmation email (via Cloud Function)
    - _Requirements: 5.5_

  - [~] 13.4 Create order history page
    - Display user's past orders
    - Show order status and details
    - Add view order detail link
    - _Requirements: 6.2_

  - [~] 13.5 Create order detail page
    - Display complete order information
    - Show order status history
    - Display tracking information if available
    - _Requirements: 6.2_

  - [~] 13.6 Write unit tests for order management
    - Test order creation
    - Test order retrieval
    - Test order status updates
    - _Requirements: 5.5, 6.2_

- [~] 14. Checkpoint - Verify complete purchase flow
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 15. Implement payment gateway integrations
  - [~] 15.1 Create VNPay integration
    - Implement createVNPayPaymentUrl function with signature generation
    - Create VNPay return URL handler
    - Verify payment signature on callback
    - Update order payment status
    - Handle payment errors with Vietnamese messages
    - _Requirements: 5.4, 7.6_

  - [~] 15.2 Write property test for VNPay payment format
    - **Property 13: Payment Request Format Validation**
    - **Validates: Requirements 7.6**
    - Test that VNPay requests contain all required fields in correct format

  - [~] 15.3 Create MoMo integration
    - Implement createMoMoPayment function with signature
    - Create MoMo return URL handler
    - Create MoMo IPN webhook handler
    - Verify payment signature
    - Update order payment status
    - _Requirements: 5.4, 7.6_

  - [~] 15.4 Write property test for MoMo payment format
    - **Property 13: Payment Request Format Validation**
    - **Validates: Requirements 7.6**
    - Test that MoMo requests contain all required fields in correct format

  - [~] 15.5 Create payment API routes
    - Create /api/payment/vnpay/create endpoint
    - Create /api/payment/vnpay/callback endpoint
    - Create /api/payment/momo/create endpoint
    - Create /api/payment/momo/ipn endpoint
    - Add error handling and logging
    - _Requirements: 5.4, 7.6_

  - [~] 15.6 Write unit tests for payment integrations
    - Test signature generation
    - Test callback handling
    - Test error scenarios
    - _Requirements: 5.4, 7.6_

- [ ] 16. Implement shipping integrations
  - [~] 16.1 Create shipping calculation function
    - Implement calculateShippingFee based on address, weight, delivery type
    - Add distance calculation logic
    - Handle different shipping zones
    - _Requirements: 5.3_

  - [~] 16.2 Create Ahamove integration
    - Implement createAhamoveOrder function
    - Handle delivery order creation
    - Store tracking information
    - _Requirements: 5.3_

  - [~] 16.3 Create shipping API routes
    - Create /api/shipping/calculate endpoint
    - Create /api/shipping/ahamove/create endpoint
    - Add error handling
    - _Requirements: 5.3_

  - [~] 16.4 Write unit tests for shipping integrations
    - Test shipping fee calculation
    - Test delivery order creation
    - Test error handling
    - _Requirements: 5.3_

- [ ] 17. Implement Firebase Storage for images
  - [~] 17.1 Create image upload helper functions
    - Implement uploadImage function with progress tracking
    - Implement deleteImage function
    - Generate optimized image URLs
    - Handle upload errors
    - _Requirements: 7.5_

  - [~] 17.2 Write property test for image storage round-trip
    - **Property 12: Image Storage Round-Trip**
    - **Validates: Requirements 7.5**
    - Test that uploaded image URL points to accessible, retrievable image

  - [~] 17.2 Create image upload component
    - Implement drag-and-drop upload
    - Show upload progress
    - Display image preview
    - Handle multiple images
    - _Requirements: 7.5_

  - [~] 17.3 Write unit tests for image upload
    - Test upload functionality
    - Test error handling
    - Test progress tracking
    - _Requirements: 7.5_

- [ ] 18. Build blog functionality
  - [~] 18.1 Create blog data functions
    - Implement getBlogPosts with pagination
    - Implement getBlogPostBySlug function
    - Implement getBlogPostsByCategory function
    - _Requirements: 1.2_

  - [~] 18.2 Create blog listing page
    - Display blog posts in grid
    - Show featured image, title, excerpt
    - Implement pagination
    - Add category filter
    - Add SEO metadata
    - _Requirements: 1.2_

  - [~] 18.3 Create blog post page
    - Display full blog post content
    - Render HTML content safely
    - Show author and publish date
    - Add related posts section
    - Add structured data (JSON-LD) for SEO
    - _Requirements: 1.2_

  - [~] 18.4 Write unit tests for blog functionality
    - Test blog listing
    - Test blog post rendering
    - Test category filtering
    - _Requirements: 1.2_

- [ ] 19. Implement static pages
  - [~] 19.1 Create homepage
    - Add hero section with CTA buttons
    - Display featured categories
    - Show best sellers section
    - Show new arrivals section
    - Add about us section
    - Add blog preview section
    - Optimize for SEO with metadata
    - _Requirements: 1.1, 2.1_

  - [~] 19.2 Create about page
    - Add company story and mission
    - Display team or bakery images
    - Add contact information
    - _Requirements: 1.1_

  - [~] 19.3 Create contact page
    - Add contact form with validation
    - Integrate Google Maps with store location
    - Display contact information (phone, email, address)
    - Add business hours
    - _Requirements: 1.1, 7.7_

  - [~] 19.4 Create policy pages
    - Create shipping policy page
    - Create return and refund policy page
    - Create privacy policy page
    - Create shopping guide page
    - _Requirements: 1.1_

  - [~] 19.5 Write unit tests for static pages
    - Test homepage rendering
    - Test contact form validation
    - Test policy pages rendering
    - _Requirements: 1.1_

- [ ] 20. Implement Google Maps integration
  - [~] 20.1 Create GoogleMap component
    - Integrate Google Maps JavaScript API
    - Display store location marker
    - Add map controls
    - Handle API key configuration
    - _Requirements: 7.7_

  - [~] 20.2 Add map to contact page
    - Integrate GoogleMap component
    - Display store address
    - Add directions link
    - _Requirements: 7.7_

  - [~] 20.3 Write unit tests for map integration
    - Test map component rendering
    - Test marker display
    - _Requirements: 7.7_

- [ ] 21. Implement live chat integrations
  - [~] 21.1 Create ZaloChat component
    - Load Zalo SDK
    - Configure Zalo Official Account widget
    - Set welcome message in Vietnamese
    - _Requirements: 1.3_

  - [~] 21.2 Create MessengerChat component
    - Load Facebook SDK
    - Configure Messenger customer chat plugin
    - Set theme color and greetings
    - _Requirements: 1.3_

  - [~] 21.3 Add live chat to layout
    - Integrate ZaloChat and MessengerChat in root layout
    - Position chat widgets appropriately
    - _Requirements: 1.3_

- [ ] 22. Build admin dashboard
  - [~] 22.1 Create admin authentication guard
    - Implement admin role check
    - Create protected route wrapper
    - Redirect non-admin users
    - _Requirements: 6.3_

  - [~] 22.2 Create admin dashboard page
    - Display key metrics (orders, revenue, products)
    - Show recent orders
    - Add quick action buttons
    - _Requirements: 6.3_

  - [~] 22.3 Create admin products management
    - List all products with search and filter
    - Add create product form
    - Add edit product form
    - Implement delete product with confirmation
    - Handle image uploads
    - _Requirements: 6.3_

  - [~] 22.4 Create admin orders management
    - List all orders with filters (status, date)
    - Display order details
    - Implement order status updates
    - Add admin notes functionality
    - _Requirements: 6.3_

  - [~] 22.5 Create admin blog management
    - List all blog posts
    - Add create blog post form with rich text editor
    - Add edit blog post form
    - Implement publish/unpublish functionality
    - Handle featured image upload
    - _Requirements: 6.3_

  - [~] 22.6 Write unit tests for admin functionality
    - Test admin authentication guard
    - Test product CRUD operations
    - Test order management
    - Test blog management
    - _Requirements: 6.3_

- [~] 23. Checkpoint - Verify admin functionality
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 24. Implement SEO optimization
  - [~] 24.1 Add metadata to all pages
    - Configure default metadata in root layout
    - Add page-specific metadata (title, description, keywords)
    - Add Open Graph tags
    - Add Twitter Card tags
    - _Requirements: 2.4_

  - [~] 24.2 Create structured data components
    - Create ProductStructuredData component (JSON-LD)
    - Create BlogPostStructuredData component
    - Create OrganizationStructuredData component
    - Add structured data to relevant pages
    - _Requirements: 2.4_

  - [~] 24.3 Generate sitemap
    - Create dynamic sitemap.xml
    - Include all product pages
    - Include all blog posts
    - Include static pages
    - _Requirements: 2.4_

  - [~] 24.4 Create robots.txt
    - Configure crawling rules
    - Allow/disallow appropriate paths
    - Link to sitemap
    - _Requirements: 2.4_

  - [~] 24.5 Optimize images for SEO
    - Add alt text to all images
    - Use Next.js Image component for optimization
    - Configure image formats (WebP, AVIF)
    - Implement lazy loading
    - _Requirements: 2.4_

- [ ] 25. Implement performance optimizations
  - [~] 25.1 Configure Next.js optimizations
    - Set up image optimization domains
    - Configure code splitting
    - Enable compression
    - _Requirements: 2.2_

  - [~] 25.2 Implement caching strategies
    - Enable Firestore offline persistence
    - Configure browser caching headers
    - Implement service worker for offline support
    - _Requirements: 2.2_

  - [~] 25.3 Optimize bundle size
    - Analyze bundle with webpack-bundle-analyzer
    - Implement dynamic imports for heavy components
    - Lazy load third-party scripts
    - Remove unused dependencies
    - _Requirements: 2.2_

  - [~] 25.4 Run Lighthouse performance audit
    - Test performance score (target > 90)
    - Test SEO score (target > 90)
    - Test accessibility score (target > 90)
    - Test best practices score (target > 90)
    - _Requirements: 2.2, 2.4_

- [ ] 26. Implement error handling and logging
  - [~] 26.1 Create error handling utilities
    - Implement global error handler
    - Create error logging service
    - Add error boundaries for React components
    - _Requirements: 2.2_

  - [~] 26.2 Add user-friendly error messages
    - Create error display components
    - Translate error messages to Vietnamese
    - Handle network errors gracefully
    - Handle Firebase errors with specific messages
    - _Requirements: 2.2_

  - [~] 26.3 Implement error logging
    - Log errors to Firestore
    - Add context information (user, URL, timestamp)
    - Set up error monitoring (optional: Sentry integration)
    - _Requirements: 2.2_

- [ ] 27. Create seed data and fixtures
  - [~] 27.1 Create product seed data
    - Generate sample products for all categories
    - Include Vietnamese product names and descriptions
    - Add realistic prices in VND
    - Upload sample product images
    - _Requirements: 4.1_

  - [~] 27.2 Create blog post seed data
    - Generate 10 sample blog posts based on SEO strategy
    - Include Vietnamese content
    - Add featured images
    - _Requirements: 1.2_

  - [~] 27.3 Create category seed data
    - Add all product categories (birthday cakes, bread, snack cakes, seasonal cakes)
    - Include Vietnamese names and descriptions
    - Add category images
    - _Requirements: 4.3_

  - [~] 27.4 Create seed script
    - Write script to populate Firestore with seed data
    - Add option to clear existing data
    - Document how to run seed script
    - _Requirements: 4.1_

- [ ] 28. Write end-to-end tests
  - [~] 28.1 Set up E2E testing framework
    - Install and configure Playwright or Cypress
    - Create E2E test utilities
    - Configure test environments

  - [~] 28.2 Write E2E test for complete purchase flow
    - Test browse products → add to cart → checkout → payment → confirmation
    - Verify order appears in order history
    - _Requirements: 3.2, 5.1, 5.5_

  - [~] 28.3 Write E2E test for product search and filter
    - Test search → category filter → price sort
    - Verify results match all criteria
    - _Requirements: 3.1, 4.3, 4.4_

  - [~] 28.4 Write E2E test for responsive design
    - Test critical flows on mobile, tablet, desktop viewports
    - Verify navigation, cart, checkout work on all devices
    - _Requirements: 2.3_

  - [~] 28.5 Write E2E test for error recovery
    - Simulate network failure during checkout
    - Verify cart state persists after page refresh
    - _Requirements: 2.2, 7.2_

- [ ] 29. Configure deployment
  - [~] 29.1 Set up Firebase Hosting
    - Configure Firebase Hosting in firebase.json
    - Set up custom domain (if applicable)
    - Configure SSL certificate
    - _Requirements: 2.2_

  - [~] 29.2 Create environment configurations
    - Set up development environment variables
    - Set up staging environment variables
    - Set up production environment variables
    - Document all required environment variables
    - _Requirements: 2.2_

  - [~] 29.3 Set up CI/CD pipeline
    - Create GitHub Actions workflow
    - Configure automated testing on push
    - Configure automated deployment to staging
    - Configure manual approval for production deployment
    - _Requirements: 2.2_

  - [~] 29.4 Configure Firebase Cloud Functions
    - Deploy order confirmation email function
    - Deploy payment webhook handlers
    - Deploy scheduled backup function
    - _Requirements: 5.5, 7.6_

- [ ] 30. Final testing and quality assurance
  - [~] 30.1 Run complete test suite
    - Run all unit tests with coverage report
    - Run all property-based tests
    - Run all E2E tests
    - Verify minimum 80% code coverage

  - [~] 30.2 Perform manual testing
    - Test all user flows manually
    - Test on different browsers (Chrome, Firefox, Safari, Edge)
    - Test on different devices (mobile, tablet, desktop)
    - Test payment flows with sandbox accounts

  - [~] 30.3 Security audit
    - Review Firestore security rules
    - Test unauthorized access attempts
    - Verify no sensitive data in client-side code
    - Test input validation and sanitization

  - [~] 30.4 Performance testing
    - Run Lighthouse audit on all key pages
    - Test with slow 3G network simulation
    - Verify page load times under 3 seconds
    - Test with 100 concurrent users

- [ ] 31. Documentation and handoff
  - [~] 31.1 Create user documentation
    - Write user guide for customers
    - Document ordering process
    - Document payment methods
    - Document shipping and returns

  - [~] 31.2 Create admin documentation
    - Write admin guide for product management
    - Document order processing workflow
    - Document blog content creation
    - Document common troubleshooting

  - [~] 31.3 Create developer documentation
    - Document project structure
    - Document API endpoints
    - Document environment setup
    - Document deployment process
    - Document testing procedures

- [~] 32. Final checkpoint - Production readiness
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP delivery
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation throughout development
- Property tests validate universal correctness properties defined in the design document
- Unit tests validate specific examples, edge cases, and integration points
- All code examples use TypeScript as specified in the design document
- Vietnamese language support is required for all user-facing content
- Payment gateway integrations use sandbox environments for development and testing
- Firebase services provide serverless backend infrastructure
- Next.js 14+ with App Router provides optimal SEO and performance
