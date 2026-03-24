# Store Documentation

This directory contains Zustand state management stores for the bakery e-commerce application.

## Cart Store

The cart store (`cartStore.ts`) manages shopping cart state with localStorage persistence.

### Usage

```typescript
import { useCartStore } from '@/store/cartStore';

function ProductCard({ product }) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      imageUrl: product.thumbnail,
    }, 1);
  };

  return (
    <button onClick={handleAddToCart}>
      Add to Cart
    </button>
  );
}
```

### Available Methods

- `addItem(product, quantity?)` - Add item to cart or increase quantity if exists
- `removeItem(productId)` - Remove item from cart
- `updateQuantity(productId, quantity)` - Update item quantity (removes if ≤ 0)
- `clearCart()` - Remove all items from cart
- `getTotalPrice()` - Calculate total price of all items
- `getTotalItems()` - Calculate total quantity of all items

### State Structure

```typescript
interface CartStore {
  items: CartItem[];
  // ... methods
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

### Persistence

Cart state is automatically persisted to localStorage under the key `bakery-cart-storage`. The cart will be restored when the user returns to the site.

### Requirements

- Requirements 3.2: Shopping cart functionality
- Requirements 7.2: localStorage persistence for offline support

## User Store

The user store (`userStore.ts`) manages authentication state and user profile data.

### Usage

```typescript
import { useUserStore } from '@/store/userStore';

function UserProfile() {
  const { user, loading, error } = useUserStore();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!user) return <div>Not logged in</div>;

  return (
    <div>
      <h1>Welcome, {user.displayName}</h1>
      <p>{user.email}</p>
    </div>
  );
}
```

### Available Methods

- `setUser(user, firebaseUser)` - Set user data after login
- `setLoading(loading)` - Set loading state
- `setError(error)` - Set error message
- `updateProfile(updates)` - Update user profile data
- `clearUser()` - Clear user data on logout

### State Structure

```typescript
interface UserStore {
  user: User | null; // User profile from Firestore
  firebaseUser: FirebaseUser | null; // Firebase Auth user
  loading: boolean; // Loading state
  error: string | null; // Error message
  // ... methods
}
```

### Authentication Flow

1. **Login**: Call `setUser()` with user profile and Firebase Auth user
2. **Update**: Call `updateProfile()` to update user data
3. **Logout**: Call `clearUser()` to reset state

### No Persistence

Unlike the cart store, the user store does NOT persist to localStorage. Firebase Auth handles session persistence automatically through its own mechanisms.

### Requirements

- Requirements 7.4: Authentication state management
