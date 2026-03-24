import * as fc from 'fast-check';

/**
 * Property-based testing generators using fast-check
 * These arbitraries generate random test data for property tests
 */

// Vietnamese text generators
export const vietnameseNameArbitrary = fc.constantFrom(
  'Nguyễn Văn A',
  'Trần Thị B',
  'Lê Văn C',
  'Phạm Thị D',
  'Hoàng Văn E'
);

export const vietnameseAddressArbitrary = fc.record({
  address: fc.constantFrom('123 Đường ABC', '456 Đường XYZ', '789 Đường DEF'),
  ward: fc.constantFrom('Phường 1', 'Phường 2', 'Phường 3'),
  district: fc.constantFrom('Quận 1', 'Quận 2', 'Quận 3'),
  city: fc.constantFrom('TP. Hồ Chí Minh', 'Hà Nội', 'Đà Nẵng'),
});

// Product generators
export const productIdArbitrary = fc.uuid();

export const productNameArbitrary = fc.constantFrom(
  'Bánh Kem Sinh Nhật Dâu',
  'Bánh Mì Baguette',
  'Bánh Croissant',
  'Bánh Tiramisu',
  'Bánh Red Velvet'
);

export const categoryArbitrary = fc.constantFrom(
  'birthday-cakes',
  'bread',
  'snack-cakes',
  'seasonal-cakes'
);

export const priceArbitrary = fc.integer({ min: 50000, max: 1000000 });

export const productArbitrary = fc.record({
  id: productIdArbitrary,
  name: productNameArbitrary,
  slug: fc.stringMatching(/^[a-z0-9-]+$/),
  description: fc.lorem({ maxCount: 20 }),
  price: priceArbitrary,
  category: categoryArbitrary,
  categoryName: fc.string(),
  images: fc.array(fc.webUrl(), { minLength: 1, maxLength: 5 }),
  thumbnail: fc.webUrl(),
  ingredients: fc.array(fc.string(), { minLength: 1, maxLength: 10 }),
  allergens: fc.array(fc.constantFrom('Gluten', 'Trứng', 'Sữa', 'Hạt')),
  origin: fc.constant('Việt Nam'),
  weight: fc.integer({ min: 100, max: 5000 }),
  storageInstructions: fc.string(),
  usageInstructions: fc.string(),
  shelfLife: fc.constantFrom('1 ngày', '3 ngày', '7 ngày'),
  inStock: fc.boolean(),
  stockQuantity: fc.integer({ min: 0, max: 100 }),
  isNew: fc.boolean(),
  isBestSeller: fc.boolean(),
  isFeatured: fc.boolean(),
  tags: fc.array(fc.string(), { maxLength: 5 }),
});

// Cart generators
export const cartItemArbitrary = fc.record({
  productId: productIdArbitrary,
  name: productNameArbitrary,
  price: priceArbitrary,
  quantity: fc.integer({ min: 1, max: 10 }),
  imageUrl: fc.webUrl(),
});

export const cartArbitrary = fc.array(cartItemArbitrary, {
  minLength: 0,
  maxLength: 20,
});

// Order generators
export const orderStatusArbitrary = fc.constantFrom(
  'PENDING',
  'CONFIRMED',
  'PREPARING',
  'SHIPPING',
  'DELIVERED',
  'CANCELLED'
);

export const paymentMethodArbitrary = fc.constantFrom(
  'COD',
  'BANK_TRANSFER',
  'MOMO',
  'VNPAY',
  'ZALOPAY'
);

export const shippingMethodArbitrary = fc.constantFrom('EXPRESS', 'STANDARD');

export const orderArbitrary = fc.record({
  id: fc.uuid(),
  orderNumber: fc.stringMatching(/^ORD-\d{4}-\d{3}$/),
  customerInfo: fc.record({
    fullName: vietnameseNameArbitrary,
    email: fc.emailAddress(),
    phone: fc.stringMatching(/^0\d{9}$/),
    address: fc.constantFrom('123 Đường ABC', '456 Đường XYZ', '789 Đường DEF'),
    ward: fc.constantFrom('Phường 1', 'Phường 2', 'Phường 3'),
    district: fc.constantFrom('Quận 1', 'Quận 2', 'Quận 3'),
    city: fc.constantFrom('TP. Hồ Chí Minh', 'Hà Nội', 'Đà Nẵng'),
  }),
  items: fc.array(
    fc.record({
      productId: productIdArbitrary,
      productName: productNameArbitrary,
      productImage: fc.webUrl(),
      price: priceArbitrary,
      quantity: fc.integer({ min: 1, max: 10 }),
      subtotal: priceArbitrary,
    }),
    { minLength: 1, maxLength: 10 }
  ),
  subtotal: fc.integer({ min: 50000, max: 10000000 }),
  shippingFee: fc.integer({ min: 0, max: 100000 }),
  discount: fc.integer({ min: 0, max: 500000 }),
  total: fc.integer({ min: 50000, max: 10000000 }),
  paymentMethod: paymentMethodArbitrary,
  shippingMethod: shippingMethodArbitrary,
  status: orderStatusArbitrary,
});

// Search query generators
export const searchQueryArbitrary = fc.oneof(
  fc.constantFrom('bánh', 'kem', 'sinh nhật', 'mì', 'croissant'),
  fc.string({ minLength: 2, maxLength: 50 })
);

// Viewport size generators for responsive testing
export const viewportArbitrary = fc.record({
  width: fc.oneof(
    fc.integer({ min: 320, max: 767 }), // Mobile
    fc.integer({ min: 768, max: 1023 }), // Tablet
    fc.integer({ min: 1024, max: 1920 }) // Desktop
  ),
  height: fc.integer({ min: 568, max: 1080 }),
});

// Date/timestamp generators
export const futureDateArbitrary = fc.date({ min: new Date() });
export const pastDateArbitrary = fc.date({ max: new Date() });

// VND amount generator (multiples of 1000)
export const vndAmountArbitrary = fc
  .integer({ min: 1, max: 10000 })
  .map((n) => n * 1000);

// Phone number generator (Vietnamese format)
export const vietnamesePhoneArbitrary = fc.stringMatching(/^0\d{9}$/);

// Email generator
export const emailArbitrary = fc.emailAddress();
