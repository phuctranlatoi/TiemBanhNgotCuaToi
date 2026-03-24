import Link from 'next/link';

const SOCIAL = [
  {
    label: 'Facebook',
    href: 'https://facebook.com',
    d: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com',
    d: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z',
  },
  {
    label: 'TikTok',
    href: 'https://tiktok.com',
    d: 'M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z',
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1E1208] text-[#C4B0A4] font-['Montserrat',sans-serif]">

      {/* Main Content */}
      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10">

          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3 mb-6 group">
              <div className="w-13 h-13 w-[52px] h-[52px] bg-[#C8973A] rounded-xl flex items-center justify-center text-2xl group-hover:bg-[#A07828] group-hover:scale-105 transition-all duration-200 shadow-[0_4px_16px_rgba(200,151,58,0.3)]">
                🧁
              </div>
              <div>
                <div className="font-['Playfair_Display',Georgia,serif] text-2xl font-bold text-white leading-none group-hover:text-[#E8B96A] transition-colors">
                  Sweet Crumbs
                </div>
                <div className="text-[11px] text-[#A08878] tracking-[0.18em] uppercase mt-1">
                  Bakery &amp; Patisserie
                </div>
              </div>
            </Link>
            <p className="text-[#A08878] text-sm md:text-base leading-relaxed mb-8">
              Tiệm bánh thủ công với hơn 10 năm kinh nghiệm. Mỗi chiếc bánh là một tác phẩm nghệ thuật từ nguyên liệu tươi ngon nhất.
            </p>
            <div className="flex gap-3">
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-11 h-11 bg-white/10 rounded-xl flex items-center justify-center text-[#C4B0A4] hover:bg-[#C8973A] hover:text-white hover:scale-110 hover:shadow-[0_4px_12px_rgba(200,151,58,0.4)] transition-all duration-200"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d={s.d} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-['Playfair_Display',Georgia,serif] text-lg font-bold text-white mb-6 pb-3 border-b border-white/10">
              Sản Phẩm
            </h4>
            <ul className="space-y-4">
              {[
                ['Bánh Sinh Nhật', '/products?category=birthday-cakes'],
                ['Bánh Mì Thủ Công', '/products?category=bread'],
                ['Bánh Ngọt & Pastry', '/products?category=snack-cakes'],
                ['Bánh Theo Mùa', '/products?category=seasonal'],
                ['Combo & Quà Tặng', '/products?category=gifts'],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-[#A08878] text-sm md:text-base hover:text-[#E8B96A] hover:translate-x-1.5 transition-all duration-200 inline-flex items-center gap-2.5 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C8973A]/40 group-hover:bg-[#C8973A] transition-colors flex-shrink-0" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-['Playfair_Display',Georgia,serif] text-lg font-bold text-white mb-6 pb-3 border-b border-white/10">
              Hỗ Trợ
            </h4>
            <ul className="space-y-4">
              {[
                ['Hướng Dẫn Mua Hàng', '/policies/shopping-guide'],
                ['Chính Sách Giao Hàng', '/policies/shipping'],
                ['Chính Sách Đổi Trả', '/policies/returns'],
                ['Chính Sách Bảo Mật', '/policies/privacy'],
                ['Câu Hỏi Thường Gặp', '/faq'],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-[#A08878] text-sm md:text-base hover:text-[#E8B96A] hover:translate-x-1.5 transition-all duration-200 inline-flex items-center gap-2.5 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C8973A]/40 group-hover:bg-[#C8973A] transition-colors flex-shrink-0" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-['Playfair_Display',Georgia,serif] text-lg font-bold text-white mb-6 pb-3 border-b border-white/10">
              Liên Hệ
            </h4>
            <ul className="space-y-5">
              {[
                { icon: '📍', text: '123 Đường Lê Lợi, Quận 1, TP. Hồ Chí Minh', href: undefined },
                { icon: '📞', text: '1900 636 996', href: 'tel:1900636996' },
                { icon: '✉️', text: 'hello@sweetcrumbs.vn', href: 'mailto:hello@sweetcrumbs.vn' },
                { icon: '🕐', text: 'T2–CN: 7:00 – 22:00', href: undefined },
              ].map((item) => (
                <li key={item.text} className="flex items-start gap-3.5">
                  <span className="text-xl flex-shrink-0 mt-0.5">{item.icon}</span>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-[#A08878] text-sm md:text-base hover:text-[#E8B96A] transition-colors leading-relaxed"
                    >
                      {item.text}
                    </a>
                  ) : (
                    <span className="text-[#A08878] text-sm md:text-base leading-relaxed">{item.text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 py-7 flex flex-col sm:flex-row items-center justify-between gap-5 text-sm text-[#A08878]">
          <p className="text-sm md:text-base">
            © {year} Sweet Crumbs Bakery. All rights reserved.
          </p>
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <span className="text-xs md:text-sm text-[#6B5744]">Thanh toán:</span>
            {['COD', 'MoMo', 'VNPay', 'ZaloPay'].map((m) => (
              <span
                key={m}
                className="px-3 py-1.5 bg-white/10 hover:bg-[#C8973A]/20 rounded-lg text-[#C4B0A4] text-xs font-semibold transition-colors duration-200 cursor-default"
              >
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
