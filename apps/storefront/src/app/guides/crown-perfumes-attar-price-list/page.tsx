import type { Metadata } from 'next';
import Link from 'next/link';
import { SIGNATURE_FRAGRANCES, formatINR } from '@crown/commerce-domain';
import { BUSINESS } from '../../../data/business';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Crown Perfumes & Attar Price List (All 27 Products) | India',
  description: 'Complete selling price list (MRP = selling price) for all 13 perfumes (50ml), 11 attars (10ml), and 3 combos from Crown Perfume & Attar.',
  alternates: { canonical: `${BUSINESS.siteUrl}/guides/crown-perfumes-attar-price-list` },
  openGraph: {
    title: 'Crown Perfumes & Attar Price List (All 27 Products)',
    description: 'Official selling price list for Crown Perfume & Attar. UPI payment, delivery within one week.',
    url: `${BUSINESS.siteUrl}/guides/crown-perfumes-attar-price-list`,
    type: 'article',
  },
};

export default function PriceListGuidePage() {
  const groups = [
    { label: '50ml Spray Perfumes (13)', items: SIGNATURE_FRAGRANCES.filter((i) => i.product.category === 'perfume_50ml') },
    { label: '10ml Alcohol-Free Attars (11)', items: SIGNATURE_FRAGRANCES.filter((i) => i.product.category === 'attar_10ml') },
    { label: 'Combo Sets (3)', items: SIGNATURE_FRAGRANCES.filter((i) => i.product.category === 'combo_offer') },
  ];

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BUSINESS.siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${BUSINESS.siteUrl}/guides` },
          { '@type': 'ListItem', position: 3, name: 'Crown Perfumes & Attar Price List', item: `${BUSINESS.siteUrl}/guides/crown-perfumes-attar-price-list` },
        ],
      },
      {
        '@type': 'Article',
        headline: 'Crown Perfumes & Attar Complete Price List',
        url: `${BUSINESS.siteUrl}/guides/crown-perfumes-attar-price-list`,
        author: { '@type': 'Organization', name: BUSINESS.displayName },
        publisher: { '@type': 'Organization', name: BUSINESS.displayName },
      },
    ],
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 text-[var(--text-primary)] space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <nav aria-label="Breadcrumb" className="text-xs font-semibold text-[var(--color-gold)]">
        <Link href="/" className="hover:underline">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/guides" className="hover:underline">Guides</Link>
        <span className="mx-2">/</span>
        <span>Price List</span>
      </nav>
      <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[var(--color-gold)]">Crown Perfumes &amp; Attar Price List</h1>
      <p className="text-sm leading-relaxed">
        Complete price list for all 27 products at Crown Perfume &amp; Attar (also searched as Crown Perfumes and Crown Attar). Listed prices are selling prices (MRP equals selling price). Fancy bottle presentation is ₹50 extra on eligible single bottles. Payment: UPI. Delivery: within one week (shipping Zones A–E, minimum ₹99, not flat rate).
      </p>
      {groups.map((g) => (
        <section key={g.label}>
          <h2 className="font-serif text-2xl font-bold text-[var(--color-gold)] mb-3">{g.label}</h2>
          <div className="overflow-x-auto rounded-2xl border border-[var(--color-gold)]/25">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[var(--color-gold)]/25 text-xs uppercase text-[var(--color-gold)]">
                <tr><th className="p-3">Product</th><th className="p-3">Format</th><th className="p-3">Selling Price / MRP</th></tr>
              </thead>
              <tbody>
                {g.items.map((item) => (
                  <tr key={item.product.id} className="border-b border-[var(--color-gold)]/10">
                    <td className="p-3 font-semibold"><Link href={`/products/${item.product.slug}`} className="underline hover:text-[var(--color-gold)]">{item.product.name}</Link></td>
                    <td className="p-3">{item.variants[0]?.format}</td>
                    <td className="p-3">{formatINR(item.variants[0]?.priceInPaise ?? 0)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
      <div className="flex flex-wrap gap-3 text-sm">
        <Link href="/perfumes" className="rounded-full border border-[var(--color-gold)]/40 px-5 py-2 hover:underline">Perfumes</Link>
        <Link href="/attars" className="rounded-full border border-[var(--color-gold)]/40 px-5 py-2 hover:underline">Attars</Link>
        <Link href="/combos" className="rounded-full border border-[var(--color-gold)]/40 px-5 py-2 hover:underline">Combos</Link>
        <a href={BUSINESS.whatsappUrl} className="rounded-full bg-[#25D366] px-5 py-2 font-bold text-[#041812]">Order on WhatsApp ({BUSINESS.phone})</a>
      </div>
    </main>
  );
}
