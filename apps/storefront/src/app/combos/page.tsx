import type { Metadata } from 'next';
import Link from 'next/link';
import { SIGNATURE_FRAGRANCES, formatINR } from '@crown/commerce-domain';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://crownperfumeandattar.com';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Combo Offers (₹399, ₹550, ₹786) | Crown Perfume & Attar',
  description: 'Explore Crown Mini (₹399), Saudi Combo (₹550), and Arabic Combo (₹786) from Crown Perfume & Attar, Ahmedabad.',
  alternates: { canonical: `${baseUrl}/combos` },
  openGraph: {
    title: 'Combo Offers (₹399, ₹550, ₹786) | Crown Perfume & Attar',
    description: 'Explore Crown Mini (₹399), Saudi Combo (₹550), and Arabic Combo (₹786).',
    url: `${baseUrl}/combos`,
    images: [{ url: '/brand/islamic-attar-trio-550.jpg', alt: 'Crown Perfume & Attar Combo Offers' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Combo Offers | Crown Perfume & Attar',
    description: 'Crown Mini (₹399), Saudi Combo (₹550), and Arabic Combo (₹786).',
  },
};

export default function CombosPage() {
  const items = SIGNATURE_FRAGRANCES.filter((i) => i.product.category === 'combo_offer');
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Combos', item: `${baseUrl}/combos` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Crown Combo Offers',
      itemListElement: items.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `${baseUrl}/products/${item.product.slug}`,
        name: item.product.name,
      })),
    },
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 text-[var(--text-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
      <nav aria-label="Breadcrumb" className="text-xs font-semibold text-[var(--color-gold)]">
        <Link href="/" className="hover:underline">Home</Link>
        <span className="mx-2">/</span>
        <span>Combos</span>
      </nav>
      <h1 className="mt-3 font-serif text-3xl sm:text-5xl font-extrabold text-[var(--color-gold)]">
        Combo Offers ({items.length})
      </h1>
      <p className="mt-2 max-w-2xl text-sm opacity-85">
        Crown Mini (₹399), Saudi Combo (₹550), and Arabic Combo (₹786). Confirm eligible picks and shipping on WhatsApp.
      </p>
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {items.map((item) => (
          <Link
            key={item.product.id}
            href={`/products/${item.product.slug}`}
            className="flex flex-col rounded-2xl border border-[var(--color-gold)]/35 bg-[var(--color-emerald)] p-5 hover:border-[var(--color-gold)]"
          >
            <div className="aspect-square w-full overflow-hidden rounded-xl bg-black/20">
              <img
                src={item.product.imageUrl}
                alt={`${item.product.name} ${item.variants[0]?.format ?? ''}`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain p-2"
              />
            </div>
            <h2 className="mt-4 font-serif text-2xl font-extrabold">{item.product.name}</h2>
            <p className="mt-1 text-xs opacity-80">{item.product.subtitle}</p>
            <p className="mt-2 font-serif text-2xl font-black text-[var(--color-gold)]">
              {formatINR(item.variants[0]?.priceInPaise ?? 0)}
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}
