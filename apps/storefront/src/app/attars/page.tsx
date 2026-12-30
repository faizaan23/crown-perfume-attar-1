import type { Metadata } from 'next';
import Link from 'next/link';
import { SIGNATURE_FRAGRANCES, formatINR } from '@crown/commerce-domain';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://crownperfumeandattar.com';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Crown Attar 10ml from ₹300 | Alcohol-Free Attars India',
  description: 'Shop Crown Attar 10ml alcohol-free oils from ₹300 to ₹550 in India. UPI payment, delivery within one week. WhatsApp order +91 9825140115.',
  alternates: { canonical: `${baseUrl}/attars` },
  openGraph: {
    title: 'Alcohol-Free Attars | Crown Perfume & Attar',
    description: 'Browse all alcohol-free attar oils (₹300–₹550). Confirm availability and final pricing on WhatsApp.',
    url: `${baseUrl}/attars`,
    images: [{ url: '/products/ameer-al-oud.jpg', alt: 'Crown Perfume & Attar Alcohol-Free Attars' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Alcohol-Free Attars | Crown Perfume & Attar',
    description: 'Browse all alcohol-free attar oils (₹300–₹550) from Crown Perfume & Attar.',
  },
};

export default function AttarsPage() {
  const items = SIGNATURE_FRAGRANCES.filter((i) => i.product.category === 'attar_10ml');
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Attars', item: `${baseUrl}/attars` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Alcohol-Free Attars',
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
        <span>Attars</span>
      </nav>
      <h1 className="mt-3 font-serif text-3xl sm:text-5xl font-extrabold text-[var(--color-gold)]">
        Alcohol-Free Attars ({items.length})
      </h1>
      <p className="mt-2 max-w-2xl text-sm opacity-85">
        Displayed prices are indicative (₹300–₹550). Fancy bottle option is ₹50 extra per bottle. Confirm availability and shipping on WhatsApp.
      </p>
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((item) => (
          <Link
            key={item.product.id}
            href={`/products/${item.product.slug}`}
            className="flex flex-col rounded-2xl border border-[var(--color-gold)]/30 bg-[var(--color-emerald)] p-4 hover:border-[var(--color-gold)]"
          >
            <div className="aspect-square w-full overflow-hidden rounded-xl bg-black/20">
              <img
                src={item.product.imageUrl}
                alt={`${item.product.name} ${item.variants[0]?.format ?? '10ml Attar'}`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain p-2"
              />
            </div>
            <h2 className="mt-3 font-serif text-lg font-extrabold">{item.product.name}</h2>
            <p className="text-xs opacity-75">{item.variants[0]?.format}</p>
            <p className="mt-1 font-serif text-lg font-black text-[var(--color-gold)]">
              {formatINR(item.variants[0]?.priceInPaise ?? 0)}
            </p>
          </Link>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap gap-3 text-sm">
        <Link href="/products/saudi-combo" className="rounded-full border border-[var(--color-gold)]/40 px-4 py-2 hover:underline">Saudi Combo (3×5ml, ₹550)</Link>
        <Link href="/products/crown-mini-combo" className="rounded-full border border-[var(--color-gold)]/40 px-4 py-2 hover:underline">Crown Mini (3×10ml, ₹399)</Link>
      </div>
    </main>
  );
}
