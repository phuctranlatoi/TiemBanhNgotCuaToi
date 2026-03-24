/**
 * Unit tests for User Store
 * Tests authentication state management functionality
 * 
 * Requirements: 7.4
 */

import { useUserStore } from '@/store/userStore';
import { User } from '@/types/user';
import { User as FirebaseUser } from 'firebase/auth';

describe('User Store', () => {
  beforeEach(() => {
    // Reset store state before each test
    useUserStore.setState({
      user: null,
      firebaseUser: null,
      loading: true,
      error: null,
    });
  });

  describe('Initial State', () => {
    it('should have correct initial state', () => {
      const state = useUserStore.getState();
      
      expect(state.user).toBeNull();
      expect(state.firebaseUser).toBeNull();
      expect(state.loading).toBe(true);
      expect(state.error).toBeNull();
    });
  });

  describe('setUser', () => {
    it('should set user and firebaseUser', () => {
      const mockUser: User = {
        id: 'user123',
        email: 'test@example.com',
        displayName: 'Test User',
        addresses: [],
        favoriteProducts: [],
        role: 'CUSTOMER',
        isActive: true,
        totalOrders: 0,
        totalSpent: 0,
        createdAt: { seconds: 1234567890, nanoseconds: 0 },
        lastLoginAt: { seconds: 1234567890, nanoseconds: 0 },
        updatedAt: { seconds: 1234567890, nanoseconds: 0 },
      };

      const mockFirebaseUser = {
        uid: 'user123',
        email: 'test@example.com',
      } as FirebaseUser;

      useUserStore.getState().setUser(mockUser, mockFirebaseUser);

      const state = useUserStore.getState();
      expect(state.user).toEqual(mockUser);
      expect(state.firebaseUser).toEqual(mockFirebaseUser);
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
    });

    it('should clear error when setting user', () => {
      useUserStore.setState({ error: 'Previous error' });

      const mockUser: User = {
        id: 'user123',
        email: 'test@example.com',
        displayName: 'Test User',
        addresses: [],
        favoriteProducts: [],
        role: 'CUSTOMER',
        isActive: true,
        totalOrders: 0,
        totalSpent: 0,
        createdAt: { seconds: 1234567890, nanoseconds: 0 },
        lastLoginAt: { seconds: 1234567890, nanoseconds: 0 },
        updatedAt: { seconds: 1234567890, nanoseconds: 0 },
      };

      useUserStore.getState().setUser(mockUser, null);

      const state = useUserStore.getState();
      expect(state.error).toBeNull();
    });
  });

  describe('setLoading', () => {
    it('should update loading state', () => {
      useUserStore.getState().setLoading(false);
      expect(useUserStore.getState().loading).toBe(false);

      useUserStore.getState().setLoading(true);
      expect(useUserStore.getState().loading).toBe(true);
    });
  });

  describe('setError', () => {
    it('should set error message and stop loading', () => {
      useUserStore.setState({ loading: true });

      useUserStore.getState().setError('Authentication failed');

      const state = useUserStore.getState();
      expect(state.error).toBe('Authentication failed');
      expect(state.loading).toBe(false);
    });

    it('should clear error when set to null', () => {
      useUserStore.setState({ error: 'Previous error' });

      useUserStore.getState().setError(null);

      expect(useUserStore.getState().error).toBeNull();
    });
  });

  describe('updateProfile', () => {
    it('should update user profile data', () => {
      const mockUser: User = {
        id: 'user123',
        email: 'test@example.com',
        displayName: 'Test User',
        phoneNumber: '0123456789',
        addresses: [],
        favoriteProducts: [],
        role: 'CUSTOMER',
        isActive: true,
        totalOrders: 0,
        totalSpent: 0,
        createdAt: { seconds: 1234567890, nanoseconds: 0 },
        lastLoginAt: { seconds: 1234567890, nanoseconds: 0 },
        updatedAt: { seconds: 1234567890, nanoseconds: 0 },
      };

      useUserStore.setState({ user: mockUser });

      useUserStore.getState().updateProfile({
        displayName: 'Updated Name',
        phoneNumber: '0987654321',
      });

      const state = useUserStore.getState();
      expect(state.user?.displayName).toBe('Updated Name');
      expect(state.user?.phoneNumber).toBe('0987654321');
      expect(state.user?.email).toBe('test@example.com'); // Unchanged
    });

    it('should not update if user is null', () => {
      useUserStore.setState({ user: null });

      useUserStore.getState().updateProfile({
        displayName: 'Updated Name',
      });

      expect(useUserStore.getState().user).toBeNull();
    });

    it('should handle partial updates', () => {
      const mockUser: User = {
        id: 'user123',
        email: 'test@example.com',
        displayName: 'Test User',
        addresses: [],
        favoriteProducts: [],
        role: 'CUSTOMER',
        isActive: true,
        totalOrders: 5,
        totalSpent: 1000000,
        createdAt: { seconds: 1234567890, nanoseconds: 0 },
        lastLoginAt: { seconds: 1234567890, nanoseconds: 0 },
        updatedAt: { seconds: 1234567890, nanoseconds: 0 },
      };

      useUserStore.setState({ user: mockUser });

      useUserStore.getState().updateProfile({
        totalOrders: 6,
      });

      const state = useUserStore.getState();
      expect(state.user?.totalOrders).toBe(6);
      expect(state.user?.totalSpent).toBe(1000000); // Unchanged
      expect(state.user?.displayName).toBe('Test User'); // Unchanged
    });
  });

  describe('clearUser', () => {
    it('should clear all user data', () => {
      const mockUser: User = {
        id: 'user123',
        email: 'test@example.com',
        displayName: 'Test User',
        addresses: [],
        favoriteProducts: [],
        role: 'CUSTOMER',
        isActive: true,
        totalOrders: 0,
        totalSpent: 0,
        createdAt: { seconds: 1234567890, nanoseconds: 0 },
        lastLoginAt: { seconds: 1234567890, nanoseconds: 0 },
        updatedAt: { seconds: 1234567890, nanoseconds: 0 },
      };

      const mockFirebaseUser = {
        uid: 'user123',
        email: 'test@example.com',
      } as FirebaseUser;

      useUserStore.setState({
        user: mockUser,
        firebaseUser: mockFirebaseUser,
        loading: false,
        error: 'Some error',
      });

      useUserStore.getState().clearUser();

      const state = useUserStore.getState();
      expect(state.user).toBeNull();
      expect(state.firebaseUser).toBeNull();
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
    });
  });

  describe('Authentication Flow', () => {
    it('should handle complete login flow', () => {
      // Initial state: loading
      expect(useUserStore.getState().loading).toBe(true);

      // Login successful
      const mockUser: User = {
        id: 'user123',
        email: 'test@example.com',
        displayName: 'Test User',
        addresses: [],
        favoriteProducts: [],
        role: 'CUSTOMER',
        isActive: true,
        totalOrders: 0,
        totalSpent: 0,
        createdAt: { seconds: 1234567890, nanoseconds: 0 },
        lastLoginAt: { seconds: 1234567890, nanoseconds: 0 },
        updatedAt: { seconds: 1234567890, nanoseconds: 0 },
      };

      const mockFirebaseUser = {
        uid: 'user123',
        email: 'test@example.com',
      } as FirebaseUser;

      useUserStore.getState().setUser(mockUser, mockFirebaseUser);

      let state = useUserStore.getState();
      expect(state.user).toEqual(mockUser);
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();

      // Update profile
      useUserStore.getState().updateProfile({ displayName: 'New Name' });
      expect(useUserStore.getState().user?.displayName).toBe('New Name');

      // Logout
      useUserStore.getState().clearUser();
      state = useUserStore.getState();
      expect(state.user).toBeNull();
      expect(state.firebaseUser).toBeNull();
    });

    it('should handle login error flow', () => {
      useUserStore.getState().setLoading(true);
      expect(useUserStore.getState().loading).toBe(true);

      useUserStore.getState().setError('Invalid credentials');

      const state = useUserStore.getState();
      expect(state.error).toBe('Invalid credentials');
      expect(state.loading).toBe(false);
      expect(state.user).toBeNull();
    });
  });
});
