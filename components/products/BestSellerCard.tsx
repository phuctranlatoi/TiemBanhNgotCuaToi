'use client';

import Image from 'next/image';
import Link from 'next/link';

interface Product {
  name: string;
  price: number;
  oldPrice?: number;
  badge?: string;
  rating: number;
  reviews: number;
}

export function BestSellerCard({ product, index }: { product: Product; index: number }) {
  return (
    <Link href={`/products/${index + 1}`} className="group">
      <div className="bg-[#FDFAF6] rounded-2xl overflow-hidden border border-[#EDE0D4] hover:border-[#C8973A]/40 hover:shadow-[0_8px_32px_rgba(42,26,14,0.12)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-[#FFF5EC]">
          <Image
            src="/placeholder-image.svg"
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {product.badge && (
            <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-bold text-white ${
              product.badge === 'Mới' ? 'bg-emerald-500' :
              product.badge === 'Hot' ? 'bg-rose-500' : 'bg-[#C8973A]'
            }`}>
              {product.badge}
            </span>
          )}
          {/* Wishlist */}
          <button
            onClick={(e) => e.preventDefault()}
            className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full shadow flex items-center justify-center text-[#A08878] opacity-0 group-hover:opacity-100 hover:text-rose-500 transition-all"
            aria-label="Yêu thích"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>

        {/* Info */}
        <div className="p-5 flex flex-col flex-1">
          <div className="flex items-center gap-1.5 mb-2">
            <span className="text-[#C8973A] text-sm leading-none">{'★'.repeat(Math.floor(product.rating))}</span>
            <span className="text-xs text-[#A08878]">{product.rating} ({product.reviews})</span>
          </div>
          <h3 className="font-semibold text-[#2A1A0E] text-base leading-snug mb-4 min-h-[2.75rem] line-clamp-2 group-hover:text-[#C8973A] transition-colors">
            {product.name}
          </h3>
          <div className="flex items-center justify-between mt-auto gap-2">
            <div className="flex items-baseline gap-2 min-w-0">
              <span className="text-lg font-bold text-[#C8973A] whitespace-nowrap">
                {product.price.toLocaleString('vi-VN')}₫
              </span>
              {product.oldPrice && (
                <span className="text-sm text-[#A08878] line-through whitespace-nowrap">
                  {product.oldPrice.toLocaleString('vi-VN')}₫
                </span>
              )}
            </div>
            <button
              onClick={(e) => e.preventDefault()}
              className="flex-shrink-0 w-9 h-9 bg-[#C8973A] rounded-full flex items-center justify-center text-white hover:bg-[#A07828] hover:scale-110 transition-all shadow-sm"
              aria-label="Thêm vào giỏ"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
