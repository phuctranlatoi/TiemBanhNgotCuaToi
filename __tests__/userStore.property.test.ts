/**
 * Property-based tests for user store authentication state management
 * **Validates: Requirements 7.4**
 */

import * as fc from 'fast-check';
import {
  defaultPropertyTestConfig,
  formatPropertyTest,
} from '@/lib/test-utils/property-test-helpers';
import { useUserStore } from '@/store/userStore';
import { User } from '@/types/user';
import { User as FirebaseUser } from 'firebase/auth';

describe('User Store Property Tests', () => {
  // Reset store before each test
  beforeEach(() => {
    useUserStore.setState({
      user: null,
      firebaseUser: null,
      loading: true,
      error: null,
    });
  });

  // Clean up after each test
  afterEach(() => {
    useUserStore.getState().clearUser();
  });

  it(
    formatPropertyTest(
      'bakery-ecommerce-website',
      11,
      'Authentication State Management'
    ),
    () => {
      /**
       * Property 11: Authentication State Management
       * **Validates: Requirements 7.4**
       * 
       * This property verifies that:
       * 1. After successful login, the authentication state persists until explicit logout
       * 2. After logout, all subsequent requests are unauthenticated
       */
      
      // Arbitrary for generating user data
      const userArbitrary = fc.record({
        id: fc.uuid(),
        email: fc.emailAddress(),
        displayName: fc.string({ minLength: 1, maxLength: 50 }),
        phoneNumber: fc.option(fc.stringMatching(/^0\d{9}$/), { nil: undefined }),
        photoURL: fc.option(fc.webUrl(), { nil: undefined }),
        addresses: fc.constant([]),
        favoriteProducts: fc.constant([]),
        role: fc.constantFrom('CUSTOMER' as const, 'ADMIN' as const),
        isActive: fc.boolean(),
        totalOrders: fc.nat(),
        totalSpent: fc.nat(),
        createdAt: fc.record({
          seconds: fc.integer({ min: 1000000000, max: 2000000000 }),
          nanoseconds: fc.integer({ min: 0, max: 999999999 }),
        }),
        lastLoginAt: fc.record({
          seconds: fc.integer({ min: 1000000000, max: 2000000000 }),
          nanoseconds: fc.integer({ min: 0, max: 999999999 }),
        }),
        updatedAt: fc.record({
          seconds: fc.integer({ min: 1000000000, max: 2000000000 }),
          nanoseconds: fc.integer({ min: 0, max: 999999999 }),
        }),
      });

      fc.assert(
        fc.property(userArbitrary, (userData: User) => {
          const store = useUserStore.getState();
          
          // Initial state: no user authenticated
          expect(store.user).toBeNull();
          expect(store.firebaseUser).toBeNull();

          // Simulate login: set user data
          const mockFirebaseUser = {
            uid: userData.id,
            email: userData.email,
            displayName: userData.displayName,
            photoURL: userData.photoURL,
          } as FirebaseUser;

          store.setUser(userData, mockFirebaseUser);

          // Verify authentication state persists after login
          const stateAfterLogin = useUserStore.getState();
          expect(stateAfterLogin.user).not.toBeNull();
          expect(stateAfterLogin.firebaseUser).not.toBeNull();
          expect(stateAfterLogin.user?.id).toBe(userData.id);
          expect(stateAfterLogin.user?.email).toBe(userData.email);
          expect(stateAfterLogin.firebaseUser?.uid).toBe(userData.id);
          expect(stateAfterLogin.loading).toBe(false);
          expect(stateAfterLogin.error).toBeNull();

          // Verify state persists across multiple reads (simulating multiple requests)
          for (let i = 0; i < 5; i++) {
            const persistedState = useUserStore.getState();
            expect(persistedState.user).not.toBeNull();
            expect(persistedState.firebaseUser).not.toBeNull();
            expect(persistedState.user?.id).toBe(userData.id);
            expect(persistedState.firebaseUser?.uid).toBe(userData.id);
          }

          // Simulate logout: clear user data
          store.clearUser();

          // Verify all subsequent requests are unauthenticated after logout
          const stateAfterLogout = useUserStore.getState();
          expect(stateAfterLogout.user).toBeNull();
          expect(stateAfterLogout.firebaseUser).toBeNull();
          expect(stateAfterLogout.loading).toBe(false);
          expect(stateAfterLogout.error).toBeNull();

          // Verify state remains unauthenticated across multiple reads
          for (let i = 0; i < 5; i++) {
            const unauthenticatedState = useUserStore.getState();
            expect(unauthenticatedState.user).toBeNull();
            expect(unauthenticatedState.firebaseUser).toBeNull();
          }

          return true;
        }),
        defaultPropertyTestConfig
      );
    }
  );
});
