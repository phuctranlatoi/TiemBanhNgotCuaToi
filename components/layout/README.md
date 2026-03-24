# Layout Components

This directory contains the main layout components for the bakery e-commerce website.

## Components

### Header

Main navigation header with the following features:

- Logo and brand name
- Desktop navigation menu (hidden on mobile)
- Search bar (expandable)
- Shopping cart icon with item count badge
- User account section (login button or user name)
- Mobile menu toggle button
- Responsive design with sticky positioning

**Props:** None (uses Zustand stores for state)

**Usage:**

```tsx
import { Header } from '@/components/layout/Header';

<Header />;
```

### Footer

Site footer with company information and links:

- Company information and contact details
- About and information links
- Policy links (shipping, returns, privacy, shopping guide)
- Social media links (Facebook, Instagram, TikTok)
- Business hours
- Copyright notice

**Props:** None

**Usage:**

```tsx
import { Footer } from '@/components/layout/Footer';

<Footer />;
```

### MobileNav

Mobile navigation drawer that slides in from the left:

- User profile section (or login button)
- Navigation links with icons
- Account links (when logged in)
- Policy links
- Social media links
- Prevents body scroll when open

**Props:**

- `isOpen: boolean` - Controls drawer visibility
- `onClose: () => void` - Callback when drawer should close

**Usage:**

```tsx
import { MobileNav } from '@/components/layout/MobileNav';

<MobileNav isOpen={isOpen} onClose={() => setIsOpen(false)} />;
```

## Responsive Design

The layout components follow these breakpoints:

- **Mobile**: 320-767px
- **Tablet**: 768-1023px
- **Desktop**: 1024px+

### Header Behavior

- Desktop: Full navigation menu visible, compact cart/account icons
- Mobile: Hamburger menu button, mobile nav drawer

### Footer Behavior

- Desktop: 4-column grid layout
- Tablet: 2-column grid layout
- Mobile: Single column stack

## State Management

The layout components integrate with Zustand stores:

- **Cart Store** (`useCartStore`): For cart item count
- **User Store** (`useUserStore`): For authentication state and user info

## Styling

Components use Tailwind CSS with custom bakery theme colors:

- `pastel-pink`: #FFE5E5
- `pastel-cream`: #FFF8F0
- `primary`: #F4A6B8
- `brown-dark`: #5D4E37

## Accessibility

- Proper ARIA labels on interactive elements
- Keyboard navigation support
- Focus management for mobile drawer
- Semantic HTML structure

## Testing

Unit tests are located in `__tests__/layout-components.test.tsx` and cover:

- Component rendering
- User interactions (clicks, toggles)
- State management integration
- Responsive behavior
- Accessibility features

Run tests:

```bash
npm test -- __tests__/layout-components.test.tsx
```

## Requirements

Implements requirements:

- **1.1**: Layout structure with header, footer, and navigation
- **2.3**: Responsive design across all device sizes
