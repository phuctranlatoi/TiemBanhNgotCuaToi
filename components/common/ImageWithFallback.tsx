'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

export interface ImageWithFallbackProps {
  src: string;
  alt: string;
  fallbackSrc?: string;
  width?: number;
  height?: number;
  className?: string;
  objectFit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down';
  priority?: boolean;
  quality?: number;
  lazy?: boolean;
  onLoad?: () => void;
  onError?: () => void;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  fallbackSrc = '/placeholder-image.svg',
  width,
  height,
  className = '',
  objectFit = 'cover',
  priority = false,
  quality = 75,
  lazy = true,
  onLoad,
  onError,
}) => {
  const [imgSrc, setImgSrc] = useState(src);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isInView, setIsInView] = useState(!lazy || priority);
  const imgRef = useRef<HTMLDivElement>(null);

  // Lazy loading with Intersection Observer
  useEffect(() => {
    if (!lazy || priority || isInView) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.disconnect();
          }
        });
      },
      {
        rootMargin: '50px',
      }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [lazy, priority, isInView]);

  // Update src when prop changes
  useEffect(() => {
    setImgSrc(src);
    setHasError(false);
    setIsLoading(true);
  }, [src]);

  const handleError = () => {
    if (!hasError) {
      setHasError(true);
      setImgSrc(fallbackSrc);
      setIsLoading(false);
      onError?.();
    }
  };

  const handleLoad = () => {
    setIsLoading(false);
    onLoad?.();
  };

  const imageProps = {
    src: imgSrc,
    alt,
    onError: handleError,
    onLoad: handleLoad,
    quality,
    className: `transition-opacity duration-300 ${
      isLoading ? 'opacity-0' : 'opacity-100'
    } ${className}`,
    style: { objectFit },
  };

  return (
    <div ref={imgRef} className="relative overflow-hidden">
      {/* Loading skeleton */}
      {isLoading && (
        <div className="absolute inset-0 bg-gray-light animate-pulse" />
      )}

      {/* Image */}
      {isInView ? (
        width && height ? (
          <Image
            {...imageProps}
            width={width}
            height={height}
            priority={priority}
            loading={priority ? undefined : 'lazy'}
          />
        ) : (
          <Image
            {...imageProps}
            fill
            priority={priority}
            loading={priority ? undefined : 'lazy'}
          />
        )
      ) : (
        <div
          className="bg-gray-light"
          style={{
            width: width || '100%',
            height: height || '100%',
            minHeight: height || 200,
          }}
        />
      )}
    </div>
  );
};
