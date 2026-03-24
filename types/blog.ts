/**
 * Blog-related types and interfaces
 */

import { Timestamp, BlogPostStatus } from './common';

/**
 * Blog post entity from Firestore
 */
export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage: string;

  // Categorization
  category: string;
  tags: string[];

  // SEO
  metaTitle: string;
  metaDescription: string;

  // Author
  authorId: string;
  authorName: string;

  // Status
  status: BlogPostStatus;
  publishedAt?: Timestamp;

  // Stats
  viewCount: number;

  // Timestamps
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

/**
 * Blog post creation payload
 */
export interface CreateBlogPostPayload {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  category: string;
  tags: string[];
  metaTitle: string;
  metaDescription: string;
  status?: BlogPostStatus;
}

/**
 * Blog post update payload
 */
export interface UpdateBlogPostPayload {
  title?: string;
  slug?: string;
  excerpt?: string;
  content?: string;
  featuredImage?: string;
  category?: string;
  tags?: string[];
  metaTitle?: string;
  metaDescription?: string;
  status?: BlogPostStatus;
}

/**
 * Blog post query filters
 */
export interface BlogPostFilters {
  category?: string;
  status?: BlogPostStatus;
  tags?: string[];
  authorId?: string;
}
