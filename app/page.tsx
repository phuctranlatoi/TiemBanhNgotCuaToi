'use client';

import { useState } from 'react';
import { ScrollReveal } from '@/components/common/ScrollReveal';
import Image from 'next/image';
import Link from 'next/link';

function NewsletterInline() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) { setDone(true); setEmail(''); }
  };
  if (done) return (
    <div className="flex items-center gap-3 px-6 py-4 bg-[#3D6B4F]/10 rounded-xl text-[#3D6B4F] font-semibold text-sm">
      ✓ Đăng ký thành công! Cảm ơn bạn.
    </div>
  );
  return (
    <form onSubmit={handleSubmit} className="flex gap-3 w-full">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email của bạn..."
        required
        className="flex-1 px-5 py-3.5 border-2 border-[#D4C0B0] rounded-xl bg-white text-[#2A1A0E] placeholder:text-[#A08878] focus:outline-none focus:border-[#C8973A] transition-colors text-sm"
      />
      <button
        type="submit"
        className="px-6 py-3.5 bg-[#2A1A0E] text-white text-sm font-bold tracking-widest uppercase hover:bg-[#C8973A] transition-colors duration-200 rounded-xl whitespace-nowrap"
      >
        Đăng Ký
      </button>
    </form>
  );
}

const TABS = ['Tất Cả', 'Bánh Sinh Nhật', 'Bánh Mì', 'Bánh Ngọt', 'Bánh Theo Mùa', 'Combo & Quà'];

const ALL_PRODUCTS: Record<number, { name: string; price: number; oldPrice?: number; badge?: string; rating: number }[]> = {
  0: [
    { name: 'Bánh Kem Dâu Tươi',  price: 350000, oldPrice: 420000, badge: 'Bán chạy', rating: 4.9 },
    { name: 'Bánh Macaron Pháp',   price: 180000,                   badge: 'Mới',       rating: 5.0 },
    { name: 'Bánh Tiramisu Ý',     price: 280000,                   badge: 'Hot',       rating: 4.8 },
    { name: 'Bánh Croissant Bơ',   price: 45000,                                        rating: 4.7 },
  ],
  1: [
    { name: 'Bánh Kem Sinh Nhật Dâu', price: 350000, oldPrice: 400000, badge: 'Bán chạy', rating: 4.9 },
    { name: 'Bánh Kem Socola',         price: 380000,                   badge: 'Hot',       rating: 4.8 },
    { name: 'Bánh Kem Matcha',         price: 320000,                   badge: 'Mới',       rating: 4.7 },
    { name: 'Bánh Kem Vani Pháp',      price: 290000,                                        rating: 4.6 },
  ],
  2: [
    { name: 'Bánh Mì Baguette',    price: 35000,                    badge: 'Mới',       rating: 4.8 },
    { name: 'Bánh Mì Croissant',   price: 45000,                    badge: 'Bán chạy', rating: 4.9 },
    { name: 'Bánh Mì Nguyên Cám',  price: 40000,                                        rating: 4.6 },
    { name: 'Bánh Mì Phô Mai',     price: 55000,                    badge: 'Hot',       rating: 4.7 },
  ],
  3: [
    { name: 'Bánh Macaron Pháp',   price: 180000,                   badge: 'Mới',       rating: 5.0 },
    { name: 'Bánh Tiramisu Ý',     price: 280000,                   badge: 'Hot',       rating: 4.8 },
    { name: 'Bánh Mousse Xoài',    price: 220000, oldPrice: 260000, badge: 'Bán chạy', rating: 4.9 },
    { name: 'Bánh Chiffon Matcha', price: 195000,                                        rating: 4.6 },
  ],
  4: [
    { name: 'Bánh Trung Thu Đặc Biệt', price: 450000, oldPrice: 520000, badge: 'Theo Mùa', rating: 4.9 },
    { name: 'Bánh Mochi Nhân Đậu',     price: 120000,                   badge: 'Mới',       rating: 4.7 },
    { name: 'Bánh Tết Truyền Thống',   price: 280000,                   badge: 'Hot',       rating: 4.8 },
    { name: 'Bánh Giáng Sinh',         price: 350000,                                        rating: 4.6 },
  ],
  5: [
    { name: 'Combo Sinh Nhật Deluxe', price: 650000, oldPrice: 780000, badge: 'Bán chạy', rating: 4.9 },
    { name: 'Hộp Quà Tặng Cao Cấp',  price: 480000,                   badge: 'Hot',       rating: 4.8 },
    { name: 'Combo Gia Đình 4 Người', price: 520000, oldPrice: 600000, badge: 'Mới',       rating: 4.7 },
    { name: 'Set Bánh Ngọt Mini',     price: 220000,                                        rating: 4.6 },
  ],
};

const INSTAGRAM = [
  { bg: '#4A7C59' }, { bg: '#3D2512' }, { bg: '#5BA08A' }, { bg: '#8B6914' },
  { bg: '#2D5A3D' }, { bg: '#4A9B8E' }, { bg: '#E8735A' }, { bg: '#1E3A5F' },
];

/* style dùng chung để căn giữa nội dung trong section */
const centerStyle = { maxWidth: '1024px', marginLeft: 'auto', marginRight: 'auto', width: '100%' };

export default function Home() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="w-full">

      {/* ══ SECTION 1: HERO ══ */}
      <section className="w-full bg-[#3D6B4F] relative overflow-hidden flex items-center justify-center min-h-[480px] md:min-h-[540px]">
        <div className="absolute top-0 left-0 w-48 h-48 bg-[#2D5A3D]/40 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#4A7C59]/30 rounded-full translate-x-1/3 translate-y-1/3 pointer-events-none" />

        <div style={centerStyle} className="relative z-10 px-6 md:px-10 py-14 flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 flex flex-col items-center md:items-start gap-5 text-center md:text-left">
            <h1 className="font-['Playfair_Display',Georgia,serif] text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.05] uppercase tracking-tight">
              Bánh Ngọt<br />
              <span className="text-[#F5E6C8]">Tươi Mỗi Ngày</span>
            </h1>
            <p className="text-white/75 text-base leading-relaxed max-w-sm">
              Tiệm bánh thủ công cao cấp — làm mới mỗi ngày từ nguyên liệu tươi ngon nhất. Giao tận nơi trong 2 giờ.
            </p>
            <Link href="/products">
              <button className="px-8 py-3 border-2 border-white text-white font-bold text-sm tracking-widest uppercase hover:bg-white hover:text-[#3D6B4F] transition-all duration-200">
                Khám Phá Ngay
              </button>
            </Link>
          </div>
          <div className="flex-shrink-0 relative w-64 h-72 md:w-72 md:h-80">
            <Image src="/placeholder-image.svg" alt="Bánh ngọt" fill className="object-contain drop-shadow-2xl" priority />
            <div className="absolute top-2 right-2 bg-white/90 rounded-2xl px-3 py-2 shadow-lg text-center">
            </div>
          </div>
        </div>
      </section>

      {/* ══ SECTION 2: BRAND INTRO ══ */}
      <section className="w-full bg-[#C8D8D0]">
        <div style={centerStyle} className="px-6 md:px-10 py-10 flex flex-col items-center text-center gap-3">
          <p className="text-[#2A3D35] text-sm md:text-base font-semibold uppercase tracking-wide leading-relaxed">
            SWEET CRUMBS LÀ TIỆM BÁNH THỦ CÔNG CAO CẤP TẠI VIỆT NAM.
          </p>
          <p className="text-[#3D5248] text-sm leading-relaxed max-w-xl">
            Được biết đến là "ngôi nhà của những chiếc bánh ngọt cao cấp". Bạn sẽ được trải nghiệm thế giới bánh ngọt hấp dẫn và thưởng thức những sản phẩm tươi ngon làm tay mỗi ngày bởi các thợ làm bánh hàng đầu.
          </p>
          <Link href="/about">
            <button className="mt-1 px-8 py-3 border-2 border-[#2A3D35] text-[#2A3D35] font-bold text-xs tracking-widest uppercase hover:bg-[#2A3D35] hover:text-white transition-all duration-200">
              Một Ngày Cùng Sweet Crumbs
            </button>
          </Link>
        </div>
      </section>

      {/* ══ SECTION 3: BEST SELLERS ══ */}
      <section className="w-full bg-[#F5F0EB]">
        <div style={centerStyle} className="px-6 md:px-10 py-14 flex flex-col items-center">
          <div className="text-center mb-10 w-full">
            <p className="font-['Playfair_Display',Georgia,serif] italic text-[#C8973A] text-xl mb-1">Homemade</p>
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-[#6B5744] mb-3">tại Sweet Crumbs Bakery</p>
            <h2 className="font-['Playfair_Display',Georgia,serif] text-3xl md:text-4xl lg:text-5xl font-black text-[#2A1A0E] uppercase leading-tight">
              Khám Phá Những Sản Phẩm<br />Bán Chạy Nhất Của Chúng Tôi
            </h2>
          </div>

          <div className="w-full flex justify-center border-b border-[#D4C0B0] mb-6 overflow-x-auto">
            <div className="flex">
              {TABS.map((tab, i) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(i)}
                  className={`flex-shrink-0 px-5 py-3 text-sm font-semibold transition-all duration-200 border-b-2 -mb-px ${
                    activeTab === i ? 'border-[#2A1A0E] text-[#2A1A0E]' : 'border-transparent text-[#A08878] hover:text-[#6B5744]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="w-full h-1.5 bg-[#EDE0D4] rounded-full mb-10 overflow-hidden">
            <div className="h-full bg-[#8BAF9A] rounded-full transition-all duration-500" style={{ width: `${((activeTab + 1) / TABS.length) * 100}%` }} />
          </div>

          <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-5">
            {ALL_PRODUCTS[activeTab].map((p, i) => (
              <ScrollReveal key={p.name} delay={i * 70} className="w-full">
                <div className="group bg-white rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col w-full">
                  <div className="relative aspect-square bg-[#F5F0EB] overflow-hidden">
                    <Image src="/placeholder-image.svg" alt={p.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    {p.badge && (
                      <span className={`absolute top-2 left-2 px-2 py-0.5 text-white text-[10px] font-bold rounded ${
                        p.badge === 'Mới' ? 'bg-emerald-500' : p.badge === 'Hot' ? 'bg-rose-500' : 'bg-[#C8973A]'
                      }`}>
                        {p.badge}
                      </span>
                    )}
                  </div>
                  <div className="p-4 flex flex-col items-center text-center">
                    <h3 className="font-bold text-[#C8973A] text-xs uppercase tracking-wide leading-snug mb-1">{p.name}</h3>
                    <div className="text-[#2A1A0E] text-sm font-semibold">
                      {p.price.toLocaleString('vi-VN')} ₫
                      {p.oldPrice && <span className="text-[#A08878] text-xs line-through ml-1.5">{p.oldPrice.toLocaleString('vi-VN')} ₫</span>}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-10">
            <Link href="/products">
              <button className="px-10 py-3.5 bg-[#E8735A] text-white font-bold text-sm tracking-widest uppercase hover:bg-[#D4614A] hover:-translate-y-0.5 transition-all duration-200 shadow-md">
                Khám Phá Menu
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ══ SECTION 4: ABOUT ══ */}
      <section className="w-full bg-[#8BAF9A]">
        <div style={centerStyle} className="grid md:grid-cols-2 min-h-[400px]">
          <div className="relative min-h-[280px] md:min-h-[400px]">
            <Image src="/placeholder-image.svg" alt="Đội ngũ Sweet Crumbs" fill className="object-cover" />
          </div>
          <div className="flex items-center justify-center px-8 py-12">
            <ScrollReveal delay={100} className="w-full">
              <div className="flex flex-col items-center md:items-start gap-5 text-center md:text-left">
                <h2 className="font-['Playfair_Display',Georgia,serif] text-3xl md:text-4xl font-black text-white uppercase leading-tight">
                  Gặp Gỡ Đội Ngũ Tuyệt Vời Của Chúng Tôi
                </h2>
                <p className="text-white/80 text-sm leading-relaxed uppercase tracking-wide">
                  Vào năm 2010, Sweet Crumbs được tạo ra bởi một đội ngũ nhỏ và đam mê.
                </p>
                <p className="text-white/70 text-sm leading-relaxed">
                  Với nhiều người yêu thích bánh ngọt, bao gồm đầu bếp siêu hạng, họ đã tạo nên nhà hàng đầu tiên tại Sài Gòn. Chúng tôi cùng nhau làm việc mỗi ngày để mang đến cho bạn một trải nghiệm độc đáo.
                </p>
                <Link href="/about">
                  <button className="px-7 py-3 border-2 border-white text-white font-bold text-xs tracking-widest uppercase hover:bg-white hover:text-[#3D6B4F] transition-all duration-200">
                    Tìm Hiểu Về Đội Ngũ Của Chúng Tôi
                  </button>
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ══ SECTION 5: NEWSLETTER ══ */}
      <section className="w-full bg-[#F5F0EB]">
        <div style={centerStyle} className="px-6 md:px-10 py-16 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex flex-col gap-3 text-center md:text-left">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-[#A08878]">Ưu Đãi Độc Quyền</p>
            <h2 className="font-['Playfair_Display',Georgia,serif] text-3xl md:text-4xl font-black text-[#2A1A0E] leading-tight">
              Nhận Ưu Đãi Đặc Biệt
            </h2>
            <p className="text-[#6B5744] text-sm leading-relaxed max-w-xs">
              Đăng ký để nhận thông báo sản phẩm mới và khuyến mãi hấp dẫn.
            </p>
          </div>
          <div className="w-full md:w-auto md:min-w-[400px]">
            <NewsletterInline />
          </div>
        </div>
      </section>

      {/* ══ SECTION 6: INSTAGRAM ══ */}
      <section className="w-full bg-white">
        <div style={centerStyle} className="px-6 md:px-10 py-14 flex flex-col items-center">
          <div className="text-center mb-10 w-full">
            <h2 className="font-['Playfair_Display',Georgia,serif] text-3xl md:text-4xl font-black text-[#2A1A0E] mb-2">
              @SweetCrumbs
            </h2>
            <p className="text-[#6B5744] text-sm uppercase tracking-widest font-medium">
              Tìm chúng tôi trên Instagram &amp; chia sẻ cuộc phiêu lưu của bạn
            </p>
          </div>
          <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-1">
            {INSTAGRAM.map((item, i) => (
              <ScrollReveal key={i} delay={i * 40} className="w-full">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block w-full aspect-square overflow-hidden"
                  style={{ backgroundColor: item.bg }}
                >
                  <Image src="/placeholder-image.svg" alt="Instagram post" fill className="object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500" />
                </a>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
