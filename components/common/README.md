# Common Components

Reusable UI components for the Bakery E-commerce website, built with React, TypeScript, and Tailwind CSS.

## Components

### Button

A versatile button component with multiple variants and states.

**Props:**

- `variant`: 'primary' | 'secondary' | 'icon' (default: 'primary')
- `size`: 'sm' | 'md' | 'lg' (default: 'md')
- `isLoading`: boolean (default: false)
- All standard HTML button attributes

**Usage:**

```tsx
import { Button } from '@/components/common';

// Primary button
<Button onClick={handleClick}>Đặt Hàng Ngay</Button>

// Secondary button
<Button variant="secondary">Xem Thêm</Button>

// Icon button
<Button variant="icon" size="sm">
  <CartIcon />
</Button>

// Loading state
<Button isLoading>Đang xử lý...</Button>
```

### Input

A form input component with validation states and helper text.

**Props:**

- `label`: string (optional)
- `error`: string (optional)
- `helperText`: string (optional)
- `validationState`: 'default' | 'error' | 'success' (default: 'default')
- All standard HTML input attributes

**Usage:**

```tsx
import { Input } from '@/components/common';

// Basic input
<Input label="Email" type="email" required />

// With error
<Input
  label="Số điện thoại"
  error="Số điện thoại không hợp lệ"
/>

// With helper text
<Input
  label="Mật khẩu"
  type="password"
  helperText="Tối thiểu 8 ký tự"
/>

// Success state
<Input
  label="Tên"
  validationState="success"
/>
```

### Modal

An accessible modal dialog component with keyboard navigation and focus management.

**Props:**

- `isOpen`: boolean (required)
- `onClose`: () => void (required)
- `title`: string (optional)
- `size`: 'sm' | 'md' | 'lg' | 'xl' (default: 'md')
- `closeOnOverlayClick`: boolean (default: true)
- `showCloseButton`: boolean (default: true)

**Usage:**

```tsx
import { Modal } from '@/components/common';

const [isOpen, setIsOpen] = useState(false);

<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Xác nhận đơn hàng"
  size="lg"
>
  <p>Bạn có chắc chắn muốn đặt hàng?</p>
  <div className="flex gap-2 mt-4">
    <Button onClick={handleConfirm}>Xác nhận</Button>
    <Button variant="secondary" onClick={() => setIsOpen(false)}>
      Hủy
    </Button>
  </div>
</Modal>;
```

**Accessibility Features:**

- Traps focus within modal when open
- Closes on Escape key press
- Returns focus to trigger element on close
- Prevents body scroll when open
- ARIA attributes for screen readers

### Loading

A loading indicator component with multiple variants.

**Props:**

- `size`: 'sm' | 'md' | 'lg' (default: 'md')
- `variant`: 'spinner' | 'dots' | 'pulse' (default: 'spinner')
- `text`: string (optional)
- `fullScreen`: boolean (default: false)

**Usage:**

```tsx
import { Loading } from '@/components/common';

// Spinner
<Loading />

// With text
<Loading text="Đang tải sản phẩm..." />

// Dots variant
<Loading variant="dots" size="lg" />

// Fullscreen loading
<Loading fullScreen text="Đang xử lý đơn hàng..." />
```

### ImageWithFallback

An optimized image component with lazy loading, fallback support, and loading states.

**Props:**

- `src`: string (required)
- `alt`: string (required)
- `fallbackSrc`: string (default: '/placeholder-image.svg')
- `width`: number (optional)
- `height`: number (optional)
- `className`: string (optional)
- `objectFit`: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down' (default: 'cover')
- `priority`: boolean (default: false)
- `quality`: number (default: 75)
- `lazy`: boolean (default: true)
- `onLoad`: () => void (optional)
- `onError`: () => void (optional)

**Usage:**

```tsx
import { ImageWithFallback } from '@/components/common';

// Basic usage
<ImageWithFallback
  src="/products/cake.jpg"
  alt="Bánh kem sinh nhật"
  width={400}
  height={300}
/>

// With fallback
<ImageWithFallback
  src={product.imageUrl}
  alt={product.name}
  fallbackSrc="/images/no-image.jpg"
  width={300}
  height={300}
/>

// Priority loading (above the fold)
<ImageWithFallback
  src="/hero-banner.jpg"
  alt="Banner"
  priority
  lazy={false}
/>

// Responsive (fill parent)
<div className="relative w-full h-64">
  <ImageWithFallback
    src="/product.jpg"
    alt="Product"
    objectFit="cover"
  />
</div>
```

**Features:**

- Automatic lazy loading with Intersection Observer
- Fallback image on error
- Loading skeleton placeholder
- Optimized with Next.js Image component
- Smooth fade-in transition

## Design System

All components follow the bakery theme design system:

**Colors:**

- Primary: Pastel pink (#f4a6b8)
- Secondary: Pastel peach (#ffd4a3)
- Accent: Soft lavender (#c9a0dc)
- Brown tones for text and accents

**Spacing:**

- Consistent padding and margins using Tailwind's spacing scale
- Border radius: 4px (buttons), 8px (cards/modals)

**Transitions:**

- Duration: 200-300ms
- Easing: ease-in-out
- Hover effects: lift, scale, color change

**Accessibility:**

- ARIA labels and roles
- Keyboard navigation support
- Focus indicators
- Screen reader friendly
- Color contrast compliance

## Testing

All components have comprehensive unit tests. Run tests with:

```bash
npm test -- __tests__/common-components.test.tsx
```

## Requirements Validation

**Validates Requirements:**

- 2.1: Responsive design with Tailwind CSS
- 2.3: Mobile-responsive components with accessibility features
