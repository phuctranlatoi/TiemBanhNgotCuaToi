'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useUserStore } from '@/store/userStore';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const user = useUserStore((state) => state.user);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  const navLinks = [
    { href: '/', label: 'Trang Chủ', icon: '🏠' },
    { href: '/products', label: 'Sản Phẩm', icon: '🧁' },
    { href: '/blog', label: 'Blog', icon: '📝' },
    { href: '/about', label: 'Về Chúng Tôi', icon: 'ℹ️' },
    { href: '/contact', label: 'Liên Hệ', icon: '📞' },
  ];

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-80 max-w-[85vw] bg-[#1E1208] shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <Link href="/" onClick={onClose} className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-[#C8973A] rounded-xl flex items-center justify-center text-xl group-hover:bg-[#A07828] transition-colors">
              🧁
            </div>
            <div>
              <div className="font-['Playfair_Display',Georgia,serif] text-lg font-bold text-white leading-none">
                Sweet Crumbs
              </div>
              <div className="text-[10px] text-[#A08878] tracking-[0.15em] uppercase mt-0.5">
                Bakery &amp; Patisserie
              </div>
            </div>
          </Link>
          <button
            onClick={onClose}
            className="p-2 text-[#A08878] hover:text-white hover:bg-white/10 rounded-xl transition-all"
            aria-label="Đóng menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* User Info */}
        <div className="px-6 py-4 border-b border-white/10">
          {user ? (
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-[#C8973A] flex items-center justify-center text-white font-bold text-lg">
                {user.displayName?.charAt(0).toUpperCase() ?? 'U'}
              </div>
              <div>
                <p className="font-semibold text-white text-sm">{user.displayName}</p>
                <p className="text-xs text-[#A08878]">{user.email}</p>
              </div>
            </div>
          ) : (
            <Link
              href="/login"
              onClick={onClose}
              className="flex items-center justify-center w-full py-3 bg-[#C8973A] hover:bg-[#A07828] text-white font-semibold rounded-xl transition-all duration-200 text-sm"
            >
              Đăng Nhập / Đăng Ký
            </Link>
          )}
        </div>

        {/* Nav Links */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className="flex items-center gap-3.5 px-4 py-3.5 rounded-xl text-[#C4B0A4] hover:bg-white/10 hover:text-white transition-all duration-200 text-base font-medium"
              >
                <span className="text-xl w-7 text-center">{link.icon}</span>
                <span>{link.label}</span>
              </Link>
            ))}
          </div>

          {user && (
            <div className="mt-6 pt-4 border-t border-white/10 space-y-1">
              <p className="px-4 text-xs font-semibold text-[#6B5744] uppercase tracking-widest mb-2">
                Tài Khoản
              </p>
              {[
                { href: '/account', label: 'Hồ Sơ', icon: '👤' },
                { href: '/account/orders', label: 'Đơn Hàng', icon: '📦' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  className="flex items-center gap-3.5 px-4 py-3.5 rounded-xl text-[#C4B0A4] hover:bg-white/10 hover:text-white transition-all duration-200 text-base font-medium"
                >
                  <span className="text-xl w-7 text-center">{link.icon}</span>
                  <span>{link.label}</span>
                </Link>
              ))}
            </div>
          )}
        </nav>

        {/* Footer */}
        <div className="px-6 py-5 border-t border-white/10">
          <p className="text-xs text-center text-[#6B5744] mb-1">Hotline</p>
          <a
            href="tel:1900636996"
            className="block text-center text-[#C8973A] font-bold text-lg hover:text-[#E8B96A] transition-colors"
          >
            1900 636 996
          </a>
          <p className="text-xs text-center text-[#6B5744] mt-1">T2–CN: 7:00 – 22:00</p>
        </div>
      </div>
    </>
  );
}
