'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const centerStyle = { maxWidth: '1280px', marginLeft: 'auto', marginRight: 'auto', width: '100%' };

const CATEGORIES = [
  { id: 'all',           label: 'Tất cả',        count: 500 },
  { id: 'birthday-cakes',label: 'Bánh Sinh Nhật', count: 120 },
  { id: 'bread',         label: 'Bánh Mì',        count: 80  },
  { id: 'snack-cakes',   label: 'Bánh Ngọt',      count: 150 },
  { id: 'seasonal',      label: 'Bánh Theo Mùa',  count: 50  },
];

const PRICE_RANGES = [
  { label: 'Dưới 200.000₫', min: 0,       max: 200000   },
  { label: '200k – 500k',   min: 200000,  max: 500000   },
  { label: '500k – 1 triệu',min: 500000,  max: 1000000  },
  { label: 'Trên 1 triệu',  min: 1000000, max: Infinity },
];

const SORT_OPTIONS = [
  { value: 'newest',     label: 'Mới nhất'        },
  { value: 'price-asc',  label: 'Giá: Thấp → Cao' },
  { value: 'price-desc', label: 'Giá: Cao → Thấp' },
  { value: 'popular',    label: 'Phổ biến nhất'   },
];

const MOCK_PRODUCTS = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  name:     ['Bánh Kem Dâu Tươi','Bánh Macaron Pháp','Bánh Tiramisu Ý','Bánh Croissant Bơ','Bánh Mousse Xoài','Bánh Chiffon Matcha'][i % 6],
  price:    [350000, 180000, 280000, 45000, 220000, 195000][i % 6],
  oldPrice: i % 5 === 0 ? [400000, 220000, 320000, 60000, 260000, 230000][i % 6] : null,
  badge:    ['', 'Mới', 'Hot', '', 'Bán chạy', ''][i % 6],
  rating:   [4.9, 5.0, 4.8, 4.7, 4.9, 4.6][i % 6],
  reviews:  [124, 89, 203, 56, 178, 92][i % 6],
}));

function useClickOutside(ref: React.RefObject<HTMLElement | null>, handler: () => void) {
  useEffect(() => {
    const listener = (e: MouseEvent) => {
      if (!ref.current || ref.current.contains(e.target as Node)) return;
      handler();
    };
    document.addEventListener('mousedown', listener);
    return () => document.removeEventListener('mousedown', listener);
  }, [ref, handler]);
}

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPrices, setSelectedPrices]     = useState<string[]>([]);
  const [sortBy, setSortBy]                     = useState('newest');
  const [filterOpen, setFilterOpen]             = useState(false);
  const [sortOpen, setSortOpen]                 = useState(false);

  const filterRef = useRef<HTMLDivElement>(null);
  const sortRef   = useRef<HTMLDivElement>(null);

  useClickOutside(filterRef, () => setFilterOpen(false));
  useClickOutside(sortRef,   () => setSortOpen(false));

  const togglePrice = (label: string) =>
    setSelectedPrices((prev) =>
      prev.includes(label) ? prev.filter((p) => p !== label) : [...prev, label]
    );

  const activeFilterCount = (selectedCategory !== 'all' ? 1 : 0) + selectedPrices.length;
  const currentSort = SORT_OPTIONS.find((o) => o.value === sortBy)!;

  return (
    <div className="min-h-screen bg-[#F5F0EB]">

      {/* Page Header */}
      <div className="w-full bg-white border-b border-[#EDE0D4]">
        <div style={centerStyle} className="px-6 md:px-10 py-8">
          <nav className="flex items-center gap-2 text-sm text-[#A08878] mb-3">
            <Link href="/" className="hover:text-[#C8973A] transition-colors">Trang chủ</Link>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-[#2A1A0E] font-semibold">Sản phẩm</span>
          </nav>
          <h1 className="font-['Playfair_Display',Georgia,serif] text-3xl md:text-4xl font-bold text-[#2A1A0E]">
            Bộ Sưu Tập Bánh Ngọt
          </h1>
          <p className="text-[#6B5744] mt-2 text-base">Khám phá hơn 500+ sản phẩm thủ công cao cấp</p>
        </div>
      </div>

      {/* Main */}
      <div style={centerStyle} className="px-6 md:px-10 py-8">

        {/* Toolbar */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="relative" ref={filterRef}>
              <button
                onClick={() => { setFilterOpen((v) => !v); setSortOpen(false); }}
                className={`flex items-center gap-2 h-11 px-5 rounded-xl border-2 text-sm font-semibold transition-all ${
                  filterOpen || activeFilterCount > 0
                    ? 'border-[#C8973A] bg-[#C8973A] text-white shadow-md'
                    : 'border-[#D4C0B0] bg-white text-[#6B5744] hover:border-[#C8973A] hover:text-[#C8973A]'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                Bộ lọc
                {activeFilterCount > 0 && (
                  <span className="w-5 h-5 bg-white text-[#C8973A] rounded-full text-xs font-bold flex items-center justify-center">
                    {activeFilterCount}
                  </span>
                )}
                <svg className={`w-3.5 h-3.5 transition-transform ${filterOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {filterOpen && (
                <div className="absolute top-[calc(100%+8px)] left-0 w-80 bg-white rounded-2xl shadow-[0_12px_48px_rgba(42,26,14,0.16)] border border-[#EDE0D4] z-40">
                  <div className="p-5">
                    <p className="text-[11px] font-bold text-[#A08878] uppercase tracking-widest mb-3">Danh Mục</p>
                    <div className="space-y-1 mb-6">
                      {CATEGORIES.map((cat) => (
                        <button key={cat.id} onClick={() => setSelectedCategory(cat.id)}
                          className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                            selectedCategory === cat.id ? 'bg-[#C8973A] text-white' : 'text-[#6B5744] hover:bg-[#FFF5EC] hover:text-[#C8973A]'
                          }`}
                        >
                          <span>{cat.label}</span>
                          <span className={`text-xs ${selectedCategory === cat.id ? 'text-white/75' : 'text-[#A08878]'}`}>{cat.count}</span>
                        </button>
                      ))}
                    </div>
                    <p className="text-[11px] font-bold text-[#A08878] uppercase tracking-widest mb-3">Khoảng Giá</p>
                    <div className="space-y-1 mb-5">
                      {PRICE_RANGES.map((range) => (
                        <label key={range.label} className="flex items-center gap-3 px-4 py-2.5 rounded-xl cursor-pointer hover:bg-[#FFF5EC] transition-colors">
                          <input type="checkbox" checked={selectedPrices.includes(range.label)} onChange={() => togglePrice(range.label)} className="w-4 h-4 accent-[#C8973A]" />
                          <span className="text-sm text-[#6B5744]">{range.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-3 px-5 py-4 border-t border-[#EDE0D4]">
                    <button onClick={() => { setSelectedCategory('all'); setSelectedPrices([]); }}
                      className="flex-1 h-10 text-sm text-[#A08878] hover:text-[#C8973A] font-semibold rounded-xl border border-[#D4C0B0] hover:border-[#C8973A] transition-colors">
                      Xóa tất cả
                    </button>
                    <button onClick={() => setFilterOpen(false)}
                      className="flex-1 h-10 bg-[#C8973A] text-white rounded-xl text-sm font-semibold hover:bg-[#A07828] transition-colors">
                      Áp dụng
                    </button>
                  </div>
                </div>
              )}
            </div>

            {selectedCategory !== 'all' && (
              <span className="flex items-center gap-1.5 h-9 px-4 bg-[#FFF5EC] border border-[#C8973A]/40 text-[#C8973A] text-sm font-semibold rounded-full">
                {CATEGORIES.find((c) => c.id === selectedCategory)?.label}
                <button onClick={() => setSelectedCategory('all')} className="ml-0.5 text-lg leading-none hover:text-[#A07828]">×</button>
              </span>
            )}
          </div>

          <div className="flex items-center gap-4 flex-shrink-0">
            <span className="hidden sm:block text-sm text-[#A08878]">
              <span className="font-bold text-[#2A1A0E]">24</span> sản phẩm
            </span>
            <div className="relative" ref={sortRef}>
              <button
                onClick={() => { setSortOpen((v) => !v); setFilterOpen(false); }}
                className={`flex items-center gap-2 h-11 px-5 rounded-xl border-2 text-sm font-semibold transition-all ${
                  sortOpen ? 'border-[#C8973A] bg-[#C8973A] text-white shadow-md' : 'border-[#D4C0B0] bg-white text-[#6B5744] hover:border-[#C8973A] hover:text-[#C8973A]'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
                </svg>
                <span className="hidden sm:inline">{currentSort.label}</span>
                <span className="sm:hidden">Sắp xếp</span>
                <svg className={`w-3.5 h-3.5 transition-transform ${sortOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {sortOpen && (
                <div className="absolute top-[calc(100%+8px)] right-0 w-56 bg-white rounded-2xl shadow-[0_12px_48px_rgba(42,26,14,0.16)] border border-[#EDE0D4] z-40 py-2">
                  {SORT_OPTIONS.map((opt) => (
                    <button key={opt.value} onClick={() => { setSortBy(opt.value); setSortOpen(false); }}
                      className={`w-full flex items-center justify-between px-5 py-3 text-sm font-medium transition-all ${
                        sortBy === opt.value ? 'bg-[#FFF5EC] text-[#C8973A] font-semibold' : 'text-[#6B5744] hover:bg-[#FFF5EC] hover:text-[#C8973A]'
                      }`}
                    >
                      {opt.label}
                      {sortBy === opt.value && (
                        <svg className="w-4 h-4 text-[#C8973A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6">
          {MOCK_PRODUCTS.map((product) => (
            <Link key={product.id} href={`/products/${product.id}`} className="group">
              <div className="bg-white rounded-2xl overflow-hidden border border-[#EDE0D4] transition-all duration-300 hover:border-[#C8973A]/50 hover:shadow-[0_8px_32px_rgba(42,26,14,0.12)] hover:-translate-y-1">
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#FFF5EC]">
                  <Image src="/placeholder-image.svg" alt={product.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  {product.badge && (
                    <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-bold text-white ${
                      product.badge === 'Mới' ? 'bg-emerald-500' : product.badge === 'Hot' ? 'bg-rose-500' : 'bg-[#C8973A]'
                    }`}>{product.badge}</span>
                  )}
                  <button onClick={(e) => e.preventDefault()} aria-label="Thêm vào giỏ"
                    className="absolute bottom-3 right-3 w-9 h-9 bg-white rounded-full shadow-lg flex items-center justify-center text-[#C8973A] opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 hover:bg-[#C8973A] hover:text-white transition-all duration-200">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
                <div className="p-4 flex flex-col items-center text-center">
                  <div className="flex items-center gap-1.5 mb-2">
                    <span className="text-[#C8973A] text-sm">{'★'.repeat(Math.floor(product.rating))}</span>
                    <span className="text-xs text-[#A08878]">{product.rating} ({product.reviews})</span>
                  </div>
                  <h3 className="text-sm font-semibold text-[#2A1A0E] leading-snug mb-3 min-h-[2.5rem] line-clamp-2 group-hover:text-[#C8973A] transition-colors">
                    {product.name}
                  </h3>
                  <div className="flex flex-col items-center gap-1">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-base font-bold text-[#C8973A]">{product.price.toLocaleString('vi-VN')}₫</span>
                      {product.oldPrice && <span className="text-xs text-[#A08878] line-through">{product.oldPrice.toLocaleString('vi-VN')}₫</span>}
                    </div>
                    {product.oldPrice && (
                      <span className="px-1.5 py-0.5 bg-rose-50 text-rose-500 text-[11px] font-bold rounded-md">
                        -{Math.round((1 - product.price / product.oldPrice) * 100)}%
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-12">
          <nav className="flex items-center gap-2">
            <button className="w-11 h-11 rounded-xl border border-[#D4C0B0] text-[#A08878] hover:border-[#C8973A] hover:text-[#C8973A] transition-all flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            {[1,2,3,4,5].map((page) => (
              <button key={page} className={`w-11 h-11 rounded-xl text-sm font-semibold transition-all ${
                page === 1 ? 'bg-[#C8973A] text-white shadow-sm' : 'border border-[#D4C0B0] text-[#6B5744] hover:border-[#C8973A] hover:text-[#C8973A]'
              }`}>{page}</button>
            ))}
            <button className="w-11 h-11 rounded-xl border border-[#D4C0B0] text-[#A08878] hover:border-[#C8973A] hover:text-[#C8973A] transition-all flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
}
