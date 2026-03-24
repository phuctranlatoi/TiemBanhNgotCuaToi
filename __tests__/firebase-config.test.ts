/**
 * Unit tests for Firebase configuration
 * Validates: Requirements 7.1, 7.2
 */

import { describe, it, expect, beforeEach } from '@jest/globals';

// Set up test environment variables before any imports
process.env.NEXT_PUBLIC_FIREBASE_API_KEY = 'test-api-key';
process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN = 'test-project.firebaseapp.com';
process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID = 'test-project';
process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET = 'test-project.appspot.com';
process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID = '123456789';
process.env.NEXT_PUBLIC_FIREBASE_APP_ID = '1:123456789:web:abcdef';

describe('Firebase Configuration', () => {
  beforeEach(() => {
    // Clear any cached modules
    jest.resetModules();
  });

  it('should export all required Firebase services', async () => {
    const { db, auth, storage, default: app } = await import(
      '@/lib/firebase/config'
    );

    expect(db).toBeDefined();
    expect(auth).toBeDefined();
    expect(storage).toBeDefined();
    expect(app).toBeDefined();
  });

  it('should validate required environment variables', async () => {
    // Store original env vars
    const originalApiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;

    // Remove a required env var
    delete process.env.NEXT_PUBLIC_FIREBASE_API_KEY;

    // Clear module cache to force re-import
    jest.resetModules();

    // Expect error when importing with missing env var
    await expect(async () => {
      await import('@/lib/firebase/config');
    }).rejects.toThrow(/Missing required Firebase environment variables/);

    // Restore env vars
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY = originalApiKey;
  });

  it('should initialize Firebase app only once', async () => {
    const { default: app1 } = await import('@/lib/firebase/config');
    const { default: app2 } = await import('@/lib/firebase/config');

    // Should return the same app instance
    expect(app1).toBe(app2);
  });
});
