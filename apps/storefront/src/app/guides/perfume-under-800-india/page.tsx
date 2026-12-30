import type { Metadata } from 'next';
import Link from 'next/link';
import { SIGNATURE_FRAGRANCES, formatINR } from '@crown/commerce-domain';
import { BUSINESS } from '../../../data/business';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Perfume Under ₹800 in India | Crown Perfumes 50ml Guide',
  description: 'Compare 50ml spray perfumes priced ₹500 to ₹800 from Crown Perfume & Attar. UPI payment, delivery within one week across India.',
  alternates: { canonical: `${BUSINESS.siteUrl}/guides/perfume-under-800-india` },
  openGraph: {
    title: 'Perfume Under ₹800 in India | Crown Perfumes',
    description: '50ml spray perfumes from ₹500 to ₹800. Order on WhatsApp +91 9825140115.',
    url: `${BUSINESS.siteUrl}/guides/perfume-under-800-india`,
    type: 'article',
  },
};

export default function PerfumeUnder800Page() {
  const items = SIGNATURE_FRAGRANCES.filter(
    (i) => i.product.category === 'perfume_50ml' && (i.variants[0]?.priceInPaise ?? 0) <= 80000
  );

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BUSINESS.siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${BUSINESS.siteUrl}/guides` },
          { '@type': 'ListItem', position: 3, name: 'Perfume Under ₹800 in India', item: `${BUSINESS.siteUrl}/guides/perfume-under-800-india` },
        ],
      },
      {
        '@type': 'Article',
        headline: 'Perfume Under ₹800 in India',
        url: `${BUSINESS.siteUrl}/guides/perfume-under-800-india`,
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
        <span>Perfume Under ₹800</span>
      </nav>
      <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[var(--color-gold)]">Perfume Under ₹800 in India</h1>
      <p className="text-sm leading-relaxed">
        Crown Perfumes 50ml spray perfumes are priced from ₹500 to ₹800, including Crown Imperial 786 (₹786) and Noir Rush (₹800). All bottles are manufactured and packed by Crown Perfume in India. Payment is accepted via UPI with delivery within one week across India. Fancy bottle option is ₹50 extra where eligible.
      </p>
      <section>
        <h2 className="font-serif text-2xl font-bold text-[var(--color-gold)] mb-4">50ml Spray Perfumes Priced ₹500 – ₹800</h2>
        <div className="overflow-x-auto rounded-2xl border border-[var(--color-gold)]/25">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[var(--color-gold)]/25 text-xs uppercase text-[var(--color-gold)]">
              <tr><th className="p-3">Perfume</th><th className="p-3">Family</th><th className="p-3">Size</th><th className="p-3">Price</th></tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.product.id} className="border-b border-[var(--color-gold)]/10">
                  <td className="p-3 font-semibold"><Link href={`/products/${item.product.slug}`} className="underline hover:text-[var(--color-gold)]">{item.product.name}</Link></td>
                  <td className="p-3">{item.product.olfactoryFamily}</td>
                  <td className="p-3">50ml</td>
                  <td className="p-3">{formatINR(item.variants[0]?.priceInPaise ?? 0)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <div className="flex flex-wrap gap-3 text-sm">
        <Link href="/perfumes" className="rounded-full border border-[var(--color-gold)] px-5 py-2 font-bold text-[var(--color-gold)] hover:underline">All Perfumes</Link>
        <Link href="/products/crown-mini-combo" className="rounded-full border border-[var(--color-gold)]/40 px-5 py-2 hover:underline">Crown Mini (3×10ml, ₹399)</Link>
        <Link href="/products/saudi-combo" className="rounded-full border border-[var(--color-gold)]/40 px-5 py-2 hover:underline">Saudi Combo (3×5ml, ₹550)</Link>
        <Link href="/guides/crown-perfumes-attar-price-list" className="rounded-full border border-[var(--color-gold)]/40 px-5 py-2 hover:underline">Full Price List</Link>
        <a href={BUSINESS.whatsappUrl} className="rounded-full bg-[#25D366] px-5 py-2 font-bold text-[#041812]">Order on WhatsApp ({BUSINESS.phone})</a>
      </div>
    </main>
  );
}
