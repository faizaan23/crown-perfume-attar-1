import type { Metadata } from 'next';
import Link from 'next/link';
import { BUSINESS } from '../../data/business';

export const metadata: Metadata = {
  title: 'Fragrance Guides | Crown Perfume & Attar',
  description: 'Practical guides on attar vs spray perfume, how to apply attar oil, and how to choose a fragrance.',
  alternates: { canonical: `${BUSINESS.siteUrl}/guides` },
  openGraph: {
    title: 'Fragrance Guides | Crown Perfume & Attar',
    description: 'Simple guides for choosing and applying attars and spray perfumes.',
    url: `${BUSINESS.siteUrl}/guides`,
    type: 'website',
  },
};

const GUIDES = [
  { slug: 'crown-perfumes-attar-price-list', title: 'Complete Price List (27 Products)', desc: 'All 13 perfumes (50ml), 11 attars (10ml), and 3 combos with selling price / MRP.' },
  { slug: 'best-attar-under-400-india', title: 'Best Attar Under ₹400 in India', desc: 'Alcohol-free 10ml attar oils priced ₹300 to ₹400.' },
  { slug: 'perfume-under-800-india', title: 'Perfume Under ₹800 in India', desc: '50ml spray perfumes priced ₹500 to ₹800.' },
  { slug: 'attar-vs-perfume', title: 'Attar vs Spray Perfume', desc: 'Compare concentrated oil attars with 50ml mist sprays.' },
  { slug: 'how-to-apply-attar', title: 'How to Apply Attar', desc: 'Simple tips for applying roll-on attar oils safely and cleanly.' },
  { slug: 'how-to-choose-scent', title: 'How to Choose a Scent', desc: 'Pick between fresh, floral, woody, and oud notes.' },
];

export default function GuidesPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 text-[var(--text-primary)] space-y-6">
      <nav aria-label="Breadcrumb" className="text-xs font-semibold text-[var(--color-gold)]">
        <Link href="/" className="hover:underline">Home</Link>
        <span className="mx-2">/</span>
        <span>Guides</span>
      </nav>
      <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[var(--color-gold)]">Fragrance Guides</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {GUIDES.map((g) => (
          <Link key={g.slug} href={`/guides/${g.slug}`} className="rounded-2xl border border-[var(--color-gold)]/30 p-5 hover:border-[var(--color-gold)]">
            <h2 className="font-serif text-xl font-bold text-[var(--color-gold)]">{g.title}</h2>
            <p className="mt-2 text-xs opacity-85">{g.desc}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
