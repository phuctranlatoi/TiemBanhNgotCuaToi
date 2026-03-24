/**
 * Tests for Firestore composite indexes configuration
 * Validates: Requirements 7.1
 */

import { describe, it, expect } from '@jest/globals';
import * as fs from 'fs';
import * as path from 'path';

describe('Firestore Indexes Configuration', () => {
  let indexesConfig: any;

  beforeAll(() => {
    const indexesPath = path.join(process.cwd(), 'firestore.indexes.json');
    const indexesContent = fs.readFileSync(indexesPath, 'utf-8');
    indexesConfig = JSON.parse(indexesContent);
  });

  it('should have valid JSON structure', () => {
    expect(indexesConfig).toBeDefined();
    expect(indexesConfig.indexes).toBeDefined();
    expect(Array.isArray(indexesConfig.indexes)).toBe(true);
  });

  describe('Products Collection Indexes', () => {
    it('should have category + price index for price filtering', () => {
      const index = indexesConfig.indexes.find(
        (idx: any) =>
          idx.collectionGroup === 'products' &&
          idx.fields.length === 2 &&
          idx.fields[0].fieldPath === 'category' &&
          idx.fields[0].order === 'ASCENDING' &&
          idx.fields[1].fieldPath === 'price' &&
          idx.fields[1].order === 'ASCENDING'
      );
      expect(index).toBeDefined();
    });

    it('should have category + createdAt index for newest products', () => {
      const index = indexesConfig.indexes.find(
        (idx: any) =>
          idx.collectionGroup === 'products' &&
          idx.fields.length === 2 &&
          idx.fields[0].fieldPath === 'category' &&
          idx.fields[0].order === 'ASCENDING' &&
          idx.fields[1].fieldPath === 'createdAt' &&
          idx.fields[1].order === 'DESCENDING'
      );
      expect(index).toBeDefined();
    });

    it('should have category + orderCount index for best sellers', () => {
      const index = indexesConfig.indexes.find(
        (idx: any) =>
          idx.collectionGroup === 'products' &&
          idx.fields.length === 2 &&
          idx.fields[0].fieldPath === 'category' &&
          idx.fields[0].order === 'ASCENDING' &&
          idx.fields[1].fieldPath === 'orderCount' &&
          idx.fields[1].order === 'DESCENDING'
      );
      expect(index).toBeDefined();
    });

    it('should have inStock + isFeatured index for featured products', () => {
      const index = indexesConfig.indexes.find(
        (idx: any) =>
          idx.collectionGroup === 'products' &&
          idx.fields.length === 2 &&
          idx.fields[0].fieldPath === 'inStock' &&
          idx.fields[0].order === 'ASCENDING' &&
          idx.fields[1].fieldPath === 'isFeatured' &&
          idx.fields[1].order === 'DESCENDING'
      );
      expect(index).toBeDefined();
    });
  });

  describe('Orders Collection Indexes', () => {
    it('should have customerId + createdAt index for user order history', () => {
      const index = indexesConfig.indexes.find(
        (idx: any) =>
          idx.collectionGroup === 'orders' &&
          idx.fields.length === 2 &&
          idx.fields[0].fieldPath === 'customerId' &&
          idx.fields[0].order === 'ASCENDING' &&
          idx.fields[1].fieldPath === 'createdAt' &&
          idx.fields[1].order === 'DESCENDING'
      );
      expect(index).toBeDefined();
    });

    it('should have status + createdAt index for order management', () => {
      const index = indexesConfig.indexes.find(
        (idx: any) =>
          idx.collectionGroup === 'orders' &&
          idx.fields.length === 2 &&
          idx.fields[0].fieldPath === 'status' &&
          idx.fields[0].order === 'ASCENDING' &&
          idx.fields[1].fieldPath === 'createdAt' &&
          idx.fields[1].order === 'DESCENDING'
      );
      expect(index).toBeDefined();
    });
  });

  describe('Blog Posts Collection Indexes', () => {
    it('should have status + publishedAt index for published posts', () => {
      const index = indexesConfig.indexes.find(
        (idx: any) =>
          idx.collectionGroup === 'blog_posts' &&
          idx.fields.length === 2 &&
          idx.fields[0].fieldPath === 'status' &&
          idx.fields[0].order === 'ASCENDING' &&
          idx.fields[1].fieldPath === 'publishedAt' &&
          idx.fields[1].order === 'DESCENDING'
      );
      expect(index).toBeDefined();
    });
  });

  describe('Index Configuration', () => {
    it('should have all indexes with COLLECTION queryScope', () => {
      indexesConfig.indexes.forEach((index: any) => {
        expect(index.queryScope).toBe('COLLECTION');
      });
    });

    it('should have exactly 7 composite indexes', () => {
      expect(indexesConfig.indexes.length).toBe(7);
    });
  });
});
