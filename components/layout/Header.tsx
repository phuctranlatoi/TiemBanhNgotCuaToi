'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cartStore';
import { useUserStore } from '@/store/userStore';
import { MobileNav } from './MobileNav';

const MEGA_MENU = [
  { heading: 'Bánh Ngọt',  accent: '#C8973A', links: [
      { label: 'Bánh Kem Sinh Nhật', href: '/products?category=birthday-cakes' },
      { label: 'Macaron Pháp',       href: '/products?category=macaron' },
      { label: 'Tiramisu & Mousse',  href: '/products?category=mousse' },
      { label: 'Cupcake & Muffin',   href: '/products?category=cupcake' },
      { label: 'Eclair & Choux',     href: '/products?category=choux' },
      { label: 'Bánh Tart',          href: '/products?category=tart' },
      { label: 'Cheesecake',         href: '/products?category=cheesecake' },
  ]},
  { heading: 'Bánh Mì',    accent: '#8BAF9A', links: [
      { label: 'Croissant Bơ',       href: '/products?category=croissant' },
      { label: 'Baguette',           href: '/products?category=baguette' },
      { label: 'Sourdough',          href: '/products?category=sourdough' },
      { label: 'Bánh Mì Phô Mai',    href: '/products?category=cheese-bread' },
      { label: 'Focaccia',           href: '/products?category=focaccia' },
      { label: 'Bánh Mì Ngọt',       href: '/products?category=sweet-bread' },
  ]},
  { heading: 'Theo Dịp',   accent: '#E8735A', links: [
      { label: 'Sinh Nhật',          href: '/products?occasion=birthday' },
      { label: 'Đám Cưới',           href: '/products?occasion=wedding' },
      { label: 'Kỷ Niệm',            href: '/products?occasion=anniversary' },
      { label: 'Tiệc & Sự Kiện',     href: '/products?occasion=event' },
      { label: 'Tốt Nghiệp',         href: '/products?occasion=graduation' },
      { label: 'Quà Tặng',           href: '/products?category=gifts' },
  ]},
  { heading: 'Theo Mùa',   accent: '#7BA7BC', links: [
      { label: 'Bánh Trung Thu',     href: '/products?season=mid-autumn' },
      { label: 'Bánh Tết',           href: '/products?season=tet' },
      { label: 'Giáng Sinh',         href: '/products?season=christmas' },
      { label: 'Valentine',          href: '/products?season=valentine' },
      { label: 'Đặc Sản Đà Lạt',    href: '/products?season=dalat' },
  ]},
  { heading: 'Khám Phá',   accent: '#A07828', links: [
      { label: 'Bán Chạy Nhất',      href: '/products?sort=popular' },
      { label: 'Mới Nhất',           href: '/products?sort=newest' },
      { label: 'Không Gluten',       href: '/products?diet=gluten-free' },
      { label: 'Ít Đường',           href: '/products?diet=low-sugar' },
      { label: 'Combo Tiết Kiệm',    href: '/products?category=combo' },
      { label: 'Đặt Theo Yêu Cầu',  href: '/products?custom=true' },
  ]},
];

const SEARCH_SUGGESTIONS = [
  'Bánh kem dâu tươi', 'Macaron Pháp', 'Tiramisu', 'Croissant bơ',
  'Bánh sinh nhật', 'Bánh mì baguette', 'Bánh mousse', 'Eclair',
];

export function Header() {
  const [isScrolled, setIsScrolled]       = useState(false);
  const [mobileOpen, setMobileOpen]       = useState(false);
  const [searchOpen, setSearchOpen]       = useState(false);
  const [searchQuery, setSearchQuery]     = useState('');
  const [productDropdown, setProductDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchRef   = useRef<HTMLInputElement>(null);
  const pathname    = usePathname();
  const router      = useRouter();
  const totalItems  = useCartStore((state) => state.getTotalItems());
  const user        = useUserStore((state) => state.user);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProductDropdown(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const navLinks = [
    { href: '/',        label: 'Trang Chủ' },
    { href: '/blog',    label: 'Blog' },
    { href: '/about',   label: 'Về Chúng Tôi' },
    { href: '/contact', label: 'Liên Hệ' },
  ];

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <>
      {/* Top bar */}
      <div className="bg-[#2A1A0E] text-[#E8B96A] py-2.5 text-center hidden md:block">
        <p className="text-sm font-medium tracking-wide">
          🚚 Miễn phí giao hàng cho đơn từ 500.000₫&nbsp;&nbsp;|&nbsp;&nbsp;
          Hotline:&nbsp;
          <a href="tel:1900636996" className="underline underline-offset-2 hover:text-white transition-colors font-semibold">
            1900 636 996
          </a>
          &nbsp;&nbsp;|&nbsp;&nbsp;T2–CN: 7:00–22:00
        </p>
      </div>

      <header className={`sticky top-0 z-50 bg-white transition-all duration-300 ${
        isScrolled ? 'shadow-[0_4px_24px_rgba(42,26,14,0.12)]' : 'border-b border-[#EDE0D4]'
      }`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="flex items-center justify-between h-20 md:h-[72px] gap-6">

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden p-2 text-[#6B5744] hover:text-[#C8973A] hover:bg-[#FFF5EC] rounded-xl transition-all"
              aria-label="Mở menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
              <div className="w-11 h-11 bg-[#C8973A] rounded-xl flex items-center justify-center text-xl shadow-sm group-hover:bg-[#A07828] group-hover:scale-105 transition-all duration-200">
                🧁
              </div>
              <div className="hidden sm:block">
                <div className="font-['Playfair_Display',Georgia,serif] text-xl md:text-2xl font-bold text-[#2A1A0E] leading-none group-hover:text-[#C8973A] transition-colors">
                  Sweet Crumbs
                </div>
                <div className="text-[10px] text-[#A08878] tracking-[0.18em] uppercase mt-0.5">
                  Bakery &amp; Patisserie
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-7 flex-1 justify-center">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-5 py-2.5 text-[15px] font-semibold rounded-xl transition-all duration-200 group ${
                    isActive(link.href)
                      ? 'text-[#C8973A] bg-[#FFF5EC]'
                      : 'text-[#6B5744] hover:text-[#C8973A] hover:bg-[#FFF5EC]'
                  }`}
                >
                  {link.label}
                  <span className={`absolute bottom-1.5 left-5 right-5 h-0.5 bg-[#C8973A] rounded-full transition-transform duration-200 ${
                    isActive(link.href) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`} />
                </Link>
              ))}

              {/* Products mega-menu trigger */}
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setProductDropdown((v) => !v)}
                  className={`relative flex items-center gap-1.5 px-5 py-2.5 text-[15px] font-semibold rounded-xl transition-all duration-200 group ${
                    pathname.startsWith('/products')
                      ? 'text-[#C8973A] bg-[#FFF5EC]'
                      : 'text-[#6B5744] hover:text-[#C8973A] hover:bg-[#FFF5EC]'
                  }`}
                >
                  Sản Phẩm
                  <svg className={`w-4 h-4 transition-transform duration-200 ${productDropdown ? 'rotate-180' : ''}`}
                    fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                  <span className={`absolute bottom-1.5 left-5 right-5 h-0.5 bg-[#C8973A] rounded-full transition-transform duration-200 ${
                    pathname.startsWith('/products') ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`} />
                </button>

                {/* ── MEGA MENU PANEL ── */}
                {productDropdown && (
                  <div
                    className="absolute top-full z-50 w-screen"
                    style={{ left: '50%', transform: 'translateX(-50%) translateX(calc(50vw - 50%))' }}
                    onMouseLeave={() => setProductDropdown(false)}
                  >
                    {/* gradient accent line */}
                    <div className="h-[3px] bg-gradient-to-r from-[#C8973A] via-[#E8735A] to-[#8BAF9A]" />

                    <div className="bg-white shadow-[0_8px_32px_rgba(42,26,14,0.10)]">
                      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-8">
                        <div className="grid grid-cols-5">
                          {MEGA_MENU.map((col, i) => (
                            <div
                              key={col.heading}
                              className="px-8 first:pl-0 last:pr-0"
                              style={i > 0 ? { borderLeft: '1px solid #F0E8DF' } : {}}
                            >
                              {/* colored heading underline */}
                              <div className="mb-4">
                                <p className="text-[12px] font-bold text-[#2A1A0E] uppercase tracking-[0.15em] pb-2 inline-block"
                                  style={{ borderBottom: `2px solid ${col.accent}` }}>
                                  {col.heading}
                                </p>
                              </div>
                              <ul className="space-y-2.5">
                                {col.links.map((link) => (
                                  <li key={link.href}>
                                    <Link
                                      href={link.href}
                                      onClick={() => setProductDropdown(false)}
                                      className="text-[13.5px] text-[#6B5744] hover:text-[#2A1A0E] transition-colors duration-150"
                                      style={{ ['--accent' as string]: col.accent }}
                                    >
                                      {link.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                        <div className="mt-6 pt-4 border-t border-[#F0E8DF] flex justify-end">
                          <Link
                            href="/products"
                            onClick={() => setProductDropdown(false)}
                            className="flex items-center gap-1.5 text-[13px] font-semibold text-[#C8973A] hover:text-[#A07828] transition-colors"
                          >
                            Xem tất cả sản phẩm
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSearchOpen((v) => !v)}
                className={`p-2.5 rounded-xl transition-all duration-200 ${
                  searchOpen ? 'bg-[#C8973A] text-white' : 'text-[#6B5744] hover:text-[#C8973A] hover:bg-[#FFF5EC]'
                }`}
                aria-label="Tìm kiếm"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              <Link
                href={user ? '/account' : '/login'}
                className="hidden md:flex p-2.5 text-[#6B5744] hover:text-[#C8973A] hover:bg-[#FFF5EC] rounded-xl transition-all duration-200"
                aria-label="Tài khoản"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </Link>

              <Link
                href="/cart"
                className="relative flex items-center p-2.5 text-[#6B5744] hover:text-[#C8973A] hover:bg-[#FFF5EC] rounded-xl transition-all duration-200"
                aria-label="Giỏ hàng"
              >
                <svg className="w-[18px] h-[18px] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {totalItems > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-sm">
                    {totalItems > 9 ? '9+' : totalItems}
                  </span>
                )}
              </Link>
            </div>
          </div>

          {/* Search bar */}
          <div className={`overflow-hidden transition-all duration-300 ${
            searchOpen ? 'max-h-40 pb-4 opacity-100' : 'max-h-0 opacity-0'
          }`}>
            <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A08878] pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                ref={searchRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm bánh kem, macaron, croissant..."
                className="w-full pl-12 pr-28 py-3.5 border-2 border-[#EDE0D4] rounded-xl focus:outline-none focus:border-[#C8973A] focus:ring-2 focus:ring-[#C8973A]/15 text-[#2A1A0E] placeholder:text-[#A08878] text-base bg-[#FDFAF6] transition-all"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-[#C8973A] hover:bg-[#A07828] text-white text-sm font-semibold rounded-lg transition-colors"
              >
                Tìm kiếm
              </button>
            </form>
            <div className="max-w-2xl mx-auto mt-2 flex flex-wrap gap-2 px-1">
              {SEARCH_SUGGESTIONS.slice(0, 5).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    router.push(`/products?search=${encodeURIComponent(s)}`);
                    setSearchOpen(false);
                    setSearchQuery('');
                  }}
                  className="px-3 py-1 text-xs font-medium text-[#6B5744] bg-[#FFF5EC] hover:bg-[#C8973A] hover:text-white rounded-full border border-[#EDE0D4] hover:border-[#C8973A] transition-all duration-150"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <MobileNav isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
