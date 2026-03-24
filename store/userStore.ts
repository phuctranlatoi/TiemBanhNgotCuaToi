/**
 * User Store - Zustand state management for authentication
 * Manages user authentication state and profile data
 * 
 * Requirements: 7.4
 */

import { create } from 'zustand';
import { User as FirebaseUser } from 'firebase/auth';
import { User } from '@/types/user';

interface UserStore {
  // Authentication state
  user: User | null;
  firebaseUser: FirebaseUser | null;
  loading: boolean;
  error: string | null;

  // Actions
  setUser: (user: User | null, firebaseUser: FirebaseUser | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  updateProfile: (updates: Partial<User>) => void;
  clearUser: () => void;
}

export const useUserStore = create<UserStore>()((set) => ({
  // Initial state
  user: null,
  firebaseUser: null,
  loading: true,
  error: null,

  /**
   * Set user data after login
   * @param user - User profile data from Firestore
   * @param firebaseUser - Firebase Auth user object
   */
  setUser: (user, firebaseUser) => {
    set({
      user,
      firebaseUser,
      loading: false,
      error: null,
    });
  },

  /**
   * Set loading state
   * @param loading - Loading state
   */
  setLoading: (loading) => {
    set({ loading });
  },

  /**
   * Set error message
   * @param error - Error message or null to clear
   */
  setError: (error) => {
    set({ error, loading: false });
  },

  /**
   * Update user profile data
   * @param updates - Partial user data to update
   */
  updateProfile: (updates) => {
    set((state) => ({
      user: state.user ? { ...state.user, ...updates } : null,
    }));
  },

  /**
   * Clear user data on logout
   */
  clearUser: () => {
    set({
      user: null,
      firebaseUser: null,
      loading: false,
      error: null,
    });
  },
}));
