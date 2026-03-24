import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FooterWave } from '@/components/layout/FooterWave';
import { MobileFooter } from '@/components/layout/MobileFooter';

export const metadata: Metadata = {
  title: 'Sweet Crumbs Bakery - Bánh Ngọt Tươi Mỗi Ngày',
  description:
    'Tiệm bánh thủ công cao cấp với hơn 10 năm kinh nghiệm. Bánh kem sinh nhật, bánh mì, bánh ngọt tươi ngon. Giao hàng nhanh tại TP.HCM.',
  keywords:
    'bánh ngọt, bánh kem sinh nhật, tiệm bánh, sweet crumbs, bakery, mua bánh online, giao bánh tận nơi',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Montserrat:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col pb-16 md:pb-0" suppressHydrationWarning>
        <Header />
        <main className="flex-1 w-full">{children}</main>
        <FooterWave />
        <Footer />
        <MobileFooter />
      </body>
    </html>
  );
}
