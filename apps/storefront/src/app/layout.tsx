import type { Metadata } from 'next';
import { Cormorant_Garamond, Montserrat } from 'next/font/google';
import './globals.css';
import { LayoutShell } from '../components/layout-shell';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-montserrat',
  display: 'swap',
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://crownperfumeandattar.com';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Crown Perfumes & Attar | Attars from ₹300, Perfumes from ₹500',
  description:
    'Crown Perfume & Attar online store in India. Crown Attar 10ml from ₹300, Crown Perfumes 50ml from ₹500, UPI payment, delivery within one week, WhatsApp order +91 9825140115.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Original Attars & 50ml Perfumes | Crown Perfume & Attar',
    description:
      'Alcohol-free attars (₹300-₹550) and 50ml spray perfumes (₹500-₹800) in Ahmedabad, Gujarat. Enquire on WhatsApp: 9825140115.',
    url: SITE_URL,
    images: [{ url: '/brand/crown-logo-hd.jpg', alt: 'Crown Perfume & Attar' }],
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Original Attars & 50ml Perfumes | Crown Perfume & Attar',
    description:
      'Alcohol-free attars (₹300-₹550) and 50ml spray perfumes (₹500-₹800) from Ahmedabad, Gujarat.',
  },
  keywords: [
    'Crown Perfume & Attar',
    'Crown Perfume',
    'Attar Ahmedabad',
    'Ameer Al Oud',
    'Hajre Aswad',
    'Zohrana',
    'Kiswah',
    'Al Bahr 9',
    'Al Bahr 6',
    'Crimson Night',
    'Millionnaire',
    'Legend 7',
    'Royal Crown',
    'CA 5',
    'Mukhalat',
    'Rawdha',
    'Crown Imperial 786',
    'Saiyed Mohammed Faizan',
    'Alcohol-Free Attar',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark scroll-smooth ${cormorant.variable} ${montserrat.variable}`}>
      <head>
        <link rel="dns-prefetch" href="https://wa.me" />
      </head>
      <body className="min-h-screen bg-[var(--color-emerald)] text-[var(--color-ivory)] antialiased selection:bg-[var(--color-gold)]/30">
        <LayoutShell>{children}</LayoutShell>
      </body>
    </html>
  );
}
