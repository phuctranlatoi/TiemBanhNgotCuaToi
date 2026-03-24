import { Timestamp } from 'firebase/firestore';

/**
 * Test fixtures for common data structures
 * These provide consistent test data across the test suite
 */

export const mockProduct = {
  id: 'test-product-1',
  name: 'Bánh Kem Sinh Nhật Dâu',
  slug: 'banh-kem-sinh-nhat-dau',
  description: 'Bánh kem tươi với dâu tây tươi ngon',
  price: 350000,
  originalPrice: 400000,
  category: 'birthday-cakes',
  categoryName: 'Bánh Kem Sinh Nhật',
  images: [
    'https://example.com/image1.jpg',
    'https://example.com/image2.jpg',
  ],
  thumbnail: 'https://example.com/thumbnail.jpg',
  ingredients: ['Bột mì', 'Trứng', 'Đường', 'Bơ', 'Kem tươi', 'Dâu tây'],
  allergens: ['Gluten', 'Trứng', 'Sữa'],
  origin: 'Việt Nam',
  weight: 1000,
  servingSize: '6-8 người',
  storageInstructions: 'Bảo quản trong tủ lạnh ở 2-4°C',
  usageInstructions: 'Để ở nhiệt độ phòng 30 phút trước khi dùng',
  shelfLife: '3 ngày',
  inStock: true,
  stockQuantity: 10,
  isNew: true,
  isBestSeller: false,
  isFeatured: true,
  tags: ['birthday', 'strawberry', 'cream'],
  metaTitle: 'Bánh Kem Sinh Nhật Dâu - Fresh Bakery',
  metaDescription: 'Bánh kem sinh nhật dâu tươi ngon',
  createdAt: Timestamp.now(),
  updatedAt: Timestamp.now(),
  viewCount: 100,
  orderCount: 25,
  rating: 4.5,
  reviewCount: 24,
};

export const mockCategory = {
  id: 'birthday-cakes',
  name: 'Bánh Kem Sinh Nhật',
  slug: 'banh-kem-sinh-nhat',
  description: 'Bánh kem sinh nhật đa dạng',
  imageUrl: 'https://example.com/category.jpg',
  icon: 'cake',
  order: 1,
  isActive: true,
  productCount: 15,
  createdAt: Timestamp.now(),
  updatedAt: Timestamp.now(),
};

export const mockCartItem = {
  productId: 'test-product-1',
  name: 'Bánh Kem Sinh Nhật Dâu',
  price: 350000,
  quantity: 2,
  imageUrl: 'https://example.com/thumbnail.jpg',
  specialInstructions: 'Ghi chú đặc biệt',
};

export const mockOrder = {
  id: 'test-order-1',
  orderNumber: 'ORD-2024-001',
  customerId: 'test-user-1',
  customerInfo: {
    fullName: 'Nguyễn Văn A',
    email: 'test@example.com',
    phone: '0901234567',
    address: '123 Đường ABC',
    ward: 'Phường 1',
    district: 'Quận 1',
    city: 'TP. Hồ Chí Minh',
    notes: 'Giao hàng buổi sáng',
  },
  items: [
    {
      productId: 'test-product-1',
      productName: 'Bánh Kem Sinh Nhật Dâu',
      productImage: 'https://example.com/thumbnail.jpg',
      price: 350000,
      quantity: 2,
      subtotal: 700000,
    },
  ],
  subtotal: 700000,
  shippingFee: 30000,
  discount: 0,
  total: 730000,
  paymentMethod: 'COD' as const,
  paymentStatus: 'PENDING' as const,
  shippingMethod: 'EXPRESS' as const,
  status: 'PENDING' as const,
  statusHistory: [
    {
      status: 'PENDING',
      timestamp: Timestamp.now(),
      note: 'Đơn hàng đã được tạo',
    },
  ],
  createdAt: Timestamp.now(),
  updatedAt: Timestamp.now(),
};

export const mockUser = {
  id: 'test-user-1',
  email: 'test@example.com',
  displayName: 'Nguyễn Văn A',
  phoneNumber: '0901234567',
  photoURL: 'https://example.com/avatar.jpg',
  addresses: [
    {
      id: 'address-1',
      label: 'Nhà riêng',
      fullName: 'Nguyễn Văn A',
      phone: '0901234567',
      address: '123 Đường ABC',
      ward: 'Phường 1',
      district: 'Quận 1',
      city: 'TP. Hồ Chí Minh',
      isDefault: true,
    },
  ],
  defaultAddressId: 'address-1',
  favoriteProducts: ['test-product-1'],
  role: 'CUSTOMER' as const,
  isActive: true,
  totalOrders: 5,
  totalSpent: 2500000,
  createdAt: Timestamp.now(),
  lastLoginAt: Timestamp.now(),
  updatedAt: Timestamp.now(),
};

export const mockBlogPost = {
  id: 'test-blog-1',
  title: 'Mẹo Bảo Quản Bánh Kem',
  slug: 'meo-bao-quan-banh-kem',
  excerpt: 'Hướng dẫn bảo quản bánh kem đúng cách',
  content: '<p>Nội dung chi tiết về cách bảo quản bánh kem...</p>',
  featuredImage: 'https://example.com/blog-image.jpg',
  category: 'Mẹo làm bánh',
  tags: ['bảo quản', 'bánh kem', 'tips'],
  metaTitle: 'Mẹo Bảo Quản Bánh Kem - Fresh Bakery Blog',
  metaDescription: 'Hướng dẫn chi tiết cách bảo quản bánh kem',
  authorId: 'admin-1',
  authorName: 'Admin',
  status: 'PUBLISHED' as const,
  publishedAt: Timestamp.now(),
  viewCount: 150,
  createdAt: Timestamp.now(),
  updatedAt: Timestamp.now(),
};
