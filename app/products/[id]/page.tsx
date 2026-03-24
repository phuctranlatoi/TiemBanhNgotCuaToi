'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const centerStyle = { maxWidth: '1280px', marginLeft: 'auto', marginRight: 'auto', width: '100%' };

const IMAGES = ['/placeholder-image.svg','/placeholder-image.svg','/placeholder-image.svg','/placeholder-image.svg'];

const SIZES = [
  { id: 'small',  label: 'Nhỏ', people: '4–6 người',   price: 250000 },
  { id: 'medium', label: 'Vừa', people: '6–8 người',   price: 350000 },
  { id: 'large',  label: 'Lớn', people: '10–12 người', price: 500000 },
];

function AccordionItem({ title, icon, children, defaultOpen = false }: {
  title: string; icon: string; children: React.ReactNode; defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-[#EDE0D4] last:border-b-0">
      <button onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-[#FFF5EC] transition-colors">
        <div className="flex items-center gap-3">
          <span className="text-xl">{icon}</span>
          <span className="font-['Playfair_Display',Georgia,serif] text-lg font-bold text-[#2A1A0E]">{title}</span>
        </div>
        <svg className={`w-5 h-5 text-[#C8973A] transition-transform duration-300 flex-shrink-0 ${open ? 'rotate-180' : ''}`}
          fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div className="overflow-hidden transition-all duration-300" style={{ maxHeight: open ? '2000px' : '0' }}>
        <div className="px-6 pb-6">{children}</div>
      </div>
    </div>
  );
}

export default function ProductDetailPage() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity]           = useState(1);
  const [selectedSize, setSelectedSize]   = useState('medium');
  const [selectedFlavor, setSelectedFlavor] = useState('vanilla');

  const currentPrice = SIZES.find((s) => s.id === selectedSize)?.price ?? 350000;

  return (
    <div className="min-h-screen bg-[#F5F0EB]">

      {/* Page Header */}
      <div className="w-full bg-white border-b border-[#EDE0D4]">
        <div style={centerStyle} className="px-6 md:px-10 py-6">
          <nav className="flex items-center gap-2 text-sm text-[#A08878]">
            <Link href="/" className="hover:text-[#C8973A] transition-colors">Trang chủ</Link>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <Link href="/products" className="hover:text-[#C8973A] transition-colors">Sản phẩm</Link>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-[#2A1A0E] font-semibold">Bánh Kem Sinh Nhật Dâu</span>
          </nav>
        </div>
      </div>

      <div style={centerStyle} className="px-6 md:px-10 py-10">

        {/* Product Detail */}
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-16 mb-20">

          {/* Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-[#FFF5EC] shadow-xl group">
              <Image src={IMAGES[selectedImage]} alt="Bánh Kem Sinh Nhật Dâu" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute top-5 left-5 flex flex-col gap-2">
                <span className="px-3 py-1.5 bg-emerald-500 text-white text-xs font-bold rounded-full shadow">✨ Mới</span>
                <span className="px-3 py-1.5 bg-rose-500 text-white text-xs font-bold rounded-full shadow">🔥 Bán chạy</span>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {IMAGES.map((img, i) => (
                <button key={i} onClick={() => setSelectedImage(i)}
                  className={`relative aspect-square rounded-xl overflow-hidden transition-all ${
                    selectedImage === i ? 'ring-2 ring-[#C8973A] ring-offset-2 shadow-md' : 'ring-1 ring-[#EDE0D4] hover:ring-[#C8973A]/50'
                  }`}>
                  <Image src={img} alt={`Ảnh ${i + 1}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="space-y-7">
            <div>
              <h1 className="font-['Playfair_Display',Georgia,serif] text-4xl md:text-5xl font-bold text-[#2A1A0E] leading-tight mb-4">
                Bánh Kem Sinh Nhật Dâu
              </h1>
              <div className="flex items-center gap-3">
                <span className="text-[#C8973A] text-lg">{'★'.repeat(5)}</span>
                <span className="text-[#6B5744] font-semibold">4.9</span>
                <span className="text-[#A08878] text-sm">• 2,500+ đánh giá</span>
              </div>
            </div>

            <div className="p-6 bg-[#FFF5EC] rounded-2xl border border-[#C8973A]/20">
              <div className="flex items-baseline gap-3 mb-1">
                <span className="text-4xl font-bold text-[#C8973A] font-['Playfair_Display',Georgia,serif]">
                  {currentPrice.toLocaleString('vi-VN')}₫
                </span>
                <span className="text-xl text-[#A08878] line-through">{Math.round(currentPrice * 1.14).toLocaleString('vi-VN')}₫</span>
                <span className="px-2.5 py-1 bg-rose-500 text-white text-xs font-bold rounded-full">-12%</span>
              </div>
              <p className="text-sm text-[#6B5744]">💰 Tiết kiệm {Math.round(currentPrice * 0.14).toLocaleString('vi-VN')}₫</p>
            </div>

            <p className="text-[#6B5744] text-base leading-relaxed">
              Bánh kem tươi với dâu tây nhập khẩu từ Đà Lạt, kem tươi Pháp cao cấp, được làm thủ công với công thức đặc biệt của tiệm. Hoàn hảo cho mọi dịp đặc biệt! 🎂
            </p>

            <div>
              <p className="text-[#2A1A0E] font-bold text-base mb-3">Chọn Kích Thước:</p>
              <div className="grid grid-cols-3 gap-3">
                {SIZES.map((size) => (
                  <button key={size.id} onClick={() => setSelectedSize(size.id)}
                    className={`p-4 rounded-2xl border-2 text-left transition-all ${
                      selectedSize === size.id ? 'border-[#C8973A] bg-[#FFF5EC] shadow-md' : 'border-[#EDE0D4] hover:border-[#C8973A]/50 hover:bg-[#FFF5EC]/50'
                    }`}>
                    <div className="font-bold text-[#2A1A0E] text-base mb-1">{size.label}</div>
                    <div className="text-xs text-[#A08878] mb-2">{size.people}</div>
                    <div className="text-[#C8973A] font-bold text-sm">{size.price.toLocaleString('vi-VN')}₫</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[#2A1A0E] font-bold text-base mb-3">Chọn Vị Cốt Bánh:</p>
              <select value={selectedFlavor} onChange={(e) => setSelectedFlavor(e.target.value)}
                className="w-full px-4 py-3.5 border-2 border-[#EDE0D4] rounded-xl focus:outline-none focus:border-[#C8973A] text-[#2A1A0E] font-medium bg-white hover:border-[#C8973A]/50 transition-colors cursor-pointer">
                <option value="vanilla">🍦 Vani</option>
                <option value="chocolate">🍫 Socola</option>
                <option value="strawberry">🍓 Dâu</option>
                <option value="green-tea">🍵 Trà Xanh</option>
                <option value="coffee">☕ Cà Phê</option>
              </select>
            </div>

            <div>
              <p className="text-[#2A1A0E] font-bold text-base mb-3">Số Lượng:</p>
              <div className="flex items-center gap-4">
                <div className="flex items-center border-2 border-[#EDE0D4] rounded-xl overflow-hidden">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 text-[#6B5744] hover:bg-[#C8973A] hover:text-white transition-colors font-bold text-xl flex items-center justify-center">−</button>
                  <span className="w-14 text-center font-bold text-[#2A1A0E] text-lg border-x-2 border-[#EDE0D4] h-12 flex items-center justify-center">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 text-[#6B5744] hover:bg-[#C8973A] hover:text-white transition-colors font-bold text-xl flex items-center justify-center">+</button>
                </div>
                <span className="text-sm text-[#A08878]">Còn hàng</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button className="flex-1 flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#C8973A] text-white font-semibold rounded-xl shadow-[0_4px_20px_rgba(200,151,58,0.35)] hover:bg-[#A07828] hover:-translate-y-0.5 transition-all text-base">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Thêm Vào Giỏ
              </button>
              <button className="flex-1 flex items-center justify-center gap-2.5 px-6 py-3.5 border-2 border-[#C8973A] text-[#C8973A] font-semibold rounded-xl hover:bg-[#FFF5EC] hover:-translate-y-0.5 transition-all text-base">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Mua Ngay
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 p-5 bg-white rounded-2xl border border-[#EDE0D4]">
              {[
                { icon: '📦', title: 'Còn hàng', desc: 'Sẵn sàng giao' },
                { icon: '🚚', title: 'Giao nhanh', desc: '2–4 giờ' },
                { icon: '✅', title: 'Đổi trả', desc: 'Trong 24h' },
              ].map((f) => (
                <div key={f.title} className="text-center">
                  <div className="text-2xl mb-1">{f.icon}</div>
                  <div className="text-xs font-bold text-[#2A1A0E]">{f.title}</div>
                  <div className="text-xs text-[#A08878]">{f.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Accordion */}
        <div className="mb-20">
          <h2 className="font-['Playfair_Display',Georgia,serif] text-3xl md:text-4xl font-bold text-[#2A1A0E] text-center mb-10">
            Thông Tin Chi Tiết
          </h2>
          <div className="bg-white rounded-3xl border border-[#EDE0D4] shadow-sm overflow-hidden">
            <AccordionItem title="Mô Tả Chi Tiết" icon="📝" defaultOpen>
              <div className="space-y-4 text-[#6B5744] text-base leading-relaxed">
                <p>Bánh kem sinh nhật dâu tươi được làm từ những nguyên liệu cao cấp nhất, kết hợp giữa nghệ thuật làm bánh truyền thống và kỹ thuật hiện đại.</p>
                <div className="grid sm:grid-cols-2 gap-3 mt-4">
                  {[{label:'Khối lượng',value:'1 kg',icon:'⚖️'},{label:'Phục vụ',value:'6–8 người',icon:'👥'},{label:'Xuất xứ',value:'Việt Nam',icon:'🇻🇳'},{label:'Thời gian',value:'2–4 giờ',icon:'⏱️'}].map((item) => (
                    <div key={item.label} className="flex items-center gap-3 p-4 bg-[#FFF5EC] rounded-xl">
                      <span className="text-2xl">{item.icon}</span>
                      <div>
                        <div className="text-xs text-[#A08878]">{item.label}</div>
                        <div className="font-semibold text-[#2A1A0E]">{item.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AccordionItem>
            <AccordionItem title="Thành Phần & Nguyên Liệu" icon="🥚">
              <div className="space-y-3 text-[#6B5744]">
                <div className="grid sm:grid-cols-2 gap-2">
                  {['Bột mì cao cấp','Trứng gà tươi','Đường tinh luyện','Bơ Pháp','Kem tươi Anchor','Dâu tây Đà Lạt','Vani tự nhiên','Sữa tươi'].map((ing) => (
                    <div key={ing} className="flex items-center gap-2.5 px-4 py-2.5 bg-[#FFF5EC] rounded-xl text-sm">
                      <span className="w-5 h-5 bg-[#C8973A] rounded-full flex items-center justify-center text-white text-xs flex-shrink-0">✓</span>
                      {ing}
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-4 bg-rose-50 border border-rose-200 rounded-xl text-sm text-rose-700 font-medium">⚠️ Sản phẩm chứa gluten, trứng, sữa</div>
              </div>
            </AccordionItem>
            <AccordionItem title="Hướng Dẫn Bảo Quản" icon="❄️">
              <div className="space-y-3">
                {[
                  {icon:'❄️',text:'Bảo quản trong tủ lạnh ở nhiệt độ 2–4°C'},
                  {icon:'📅',text:'Sử dụng trong vòng 3 ngày kể từ ngày nhận hàng'},
                  {icon:'🌡️',text:'Để ở nhiệt độ phòng 30 phút trước khi dùng để bánh mềm hơn'},
                  {icon:'☀️',text:'Không để bánh tiếp xúc trực tiếp với ánh nắng mặt trời'},
                ].map((tip) => (
                  <div key={tip.text} className="flex items-start gap-3 p-4 bg-[#FFF5EC] rounded-xl text-sm text-[#6B5744]">
                    <span className="text-xl flex-shrink-0">{tip.icon}</span>
                    <p>{tip.text}</p>
                  </div>
                ))}
              </div>
            </AccordionItem>
            <AccordionItem title="Đánh Giá Khách Hàng" icon="⭐">
              <div className="space-y-4">
                {[
                  {name:'Nguyễn Văn A',rating:5,text:'Bánh rất ngon, kem tươi mịn, dâu tươi ngọt. Gia đình rất hài lòng!',date:'2 ngày trước'},
                  {name:'Trần Thị B',  rating:5,text:'Đóng gói đẹp, giao hàng nhanh. Bánh ngon hơn mong đợi!',          date:'1 tuần trước'},
                  {name:'Lê Văn C',    rating:5,text:'Chất lượng tuyệt vời, giá cả hợp lý. Highly recommended!',        date:'2 tuần trước'},
                ].map((r) => (
                  <div key={r.name} className="p-5 bg-[#FFF5EC] rounded-2xl">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-[#C8973A] rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">{r.name.charAt(0)}</div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-[#2A1A0E] text-sm">{r.name}</span>
                          <span className="text-xs text-[#A08878]">{r.date}</span>
                        </div>
                        <div className="text-[#C8973A] text-sm">{'★'.repeat(r.rating)}</div>
                      </div>
                    </div>
                    <p className="text-sm text-[#6B5744] leading-relaxed">{r.text}</p>
                  </div>
                ))}
              </div>
            </AccordionItem>
          </div>
        </div>

        {/* Related Products */}
        <section className="pb-10">
          <h2 className="font-['Playfair_Display',Georgia,serif] text-3xl md:text-4xl font-bold text-[#2A1A0E] text-center mb-10">
            Sản Phẩm Liên Quan
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6">
            {[
              {name:'Bánh Kem Socola',price:380000},
              {name:'Bánh Macaron Pháp',price:180000},
              {name:'Bánh Tiramisu Ý',price:280000},
              {name:'Bánh Mousse Xoài',price:220000},
            ].map((item, i) => (
              <Link key={i} href={`/products/${i + 10}`} className="group">
                <div className="bg-white rounded-2xl overflow-hidden border border-[#EDE0D4] hover:border-[#C8973A]/50 hover:shadow-[0_8px_32px_rgba(42,26,14,0.12)] hover:-translate-y-1.5 transition-all duration-300">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#FFF5EC]">
                    <Image src="/placeholder-image.svg" alt={item.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-[#2A1A0E] text-sm leading-snug mb-2 min-h-[2.5rem] line-clamp-2 group-hover:text-[#C8973A] transition-colors">{item.name}</h3>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-base font-bold text-[#C8973A]">{item.price.toLocaleString('vi-VN')}₫</span>
                      <button onClick={(e) => e.preventDefault()} aria-label="Thêm vào giỏ"
                        className="w-8 h-8 bg-[#C8973A] rounded-full flex items-center justify-center text-white hover:bg-[#A07828] hover:scale-110 transition-all flex-shrink-0">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
