import type { Metadata } from 'next';
import Link from 'next/link';
import { SIGNATURE_FRAGRANCES, formatINR } from '@crown/commerce-domain';
import { BUSINESS } from '../../../data/business';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Best Attar Under ₹400 in India | Crown Attar Guide',
  description: 'Browse alcohol-free 10ml attar oils priced ₹300 to ₹400 from Crown Perfume & Attar. UPI payment, delivery within one week across India.',
  alternates: { canonical: `${BUSINESS.siteUrl}/guides/best-attar-under-400-india` },
  openGraph: {
    title: 'Best Attar Under ₹400 in India | Crown Attar',
    description: 'Alcohol-free 10ml attars from ₹300 to ₹400. Order on WhatsApp +91 9825140115.',
    url: `${BUSINESS.siteUrl}/guides/best-attar-under-400-india`,
    type: 'article',
  },
};

export default function BestAttarUnder400Page() {
  const items = SIGNATURE_FRAGRANCES.filter(
    (i) => i.product.category === 'attar_10ml' && (i.variants[0]?.priceInPaise ?? 0) <= 40000
  );

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BUSINESS.siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${BUSINESS.siteUrl}/guides` },
          { '@type': 'ListItem', position: 3, name: 'Best Attar Under ₹400 in India', item: `${BUSINESS.siteUrl}/guides/best-attar-under-400-india` },
        ],
      },
      {
        '@type': 'Article',
        headline: 'Best Attar Under ₹400 in India',
        url: `${BUSINESS.siteUrl}/guides/best-attar-under-400-india`,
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
        <span>Best Attar Under ₹400</span>
      </nav>
      <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[var(--color-gold)]">Best Attar Under ₹400 in India</h1>
      <p className="text-sm leading-relaxed">
        Crown Perfume &amp; Attar offers alcohol-free 10ml attar oils priced between ₹300 and ₹400, manufactured and packed by Crown Perfume in India. Choose by scent profile and daily occasion. Payment is via UPI with delivery within one week across India. Fancy bottle presentation is ₹50 extra per eligible bottle.
      </p>
      <section>
        <h2 className="font-serif text-2xl font-bold text-[var(--color-gold)] mb-4">10ml Attars Priced ₹300 – ₹400</h2>
        <div className="overflow-x-auto rounded-2xl border border-[var(--color-gold)]/25">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[var(--color-gold)]/25 text-xs uppercase text-[var(--color-gold)]">
              <tr><th className="p-3">Attar</th><th className="p-3">Family</th><th className="p-3">Size</th><th className="p-3">Price</th></tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.product.id} className="border-b border-[var(--color-gold)]/10">
                  <td className="p-3 font-semibold"><Link href={`/products/${item.product.slug}`} className="underline hover:text-[var(--color-gold)]">{item.product.name}</Link></td>
                  <td className="p-3">{item.product.olfactoryFamily}</td>
                  <td className="p-3">10ml</td>
                  <td className="p-3">{formatINR(item.variants[0]?.priceInPaise ?? 0)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <div className="flex flex-wrap gap-3 text-sm">
        <Link href="/attars" className="rounded-full border border-[var(--color-gold)] px-5 py-2 font-bold text-[var(--color-gold)] hover:underline">All Attars</Link>
        <Link href="/products/saudi-combo" className="rounded-full border border-[var(--color-gold)]/40 px-5 py-2 hover:underline">Saudi Combo (3×5ml, ₹550)</Link>
        <Link href="/products/crown-mini-combo" className="rounded-full border border-[var(--color-gold)]/40 px-5 py-2 hover:underline">Crown Mini (3×10ml, ₹399)</Link>
        <Link href="/guides/crown-perfumes-attar-price-list" className="rounded-full border border-[var(--color-gold)]/40 px-5 py-2 hover:underline">Full Price List</Link>
        <a href={BUSINESS.whatsappUrl} className="rounded-full bg-[#25D366] px-5 py-2 font-bold text-[#041812]">Order on WhatsApp ({BUSINESS.phone})</a>
      </div>
    </main>
  );
}
