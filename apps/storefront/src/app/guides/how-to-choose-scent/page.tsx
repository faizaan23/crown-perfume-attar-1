import type { Metadata } from 'next';
import Link from 'next/link';
import { BUSINESS } from '../../../data/business';

export const metadata: Metadata = {
  title: 'How to Choose a Scent | Crown Perfume & Attar',
  description: 'Pick between fresh, floral, woody, and oud fragrance families for your preference.',
  alternates: { canonical: `${BUSINESS.siteUrl}/guides/how-to-choose-scent` },
};

export default function HowToChooseScentPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 text-[var(--text-primary)] space-y-5 text-sm leading-relaxed">
      <nav aria-label="Breadcrumb" className="text-xs font-semibold text-[var(--color-gold)]">
        <Link href="/">Home</Link> / <Link href="/guides">Guides</Link> / <span>How to Choose a Scent</span>
      </nav>
      <h1 className="font-serif text-3xl font-extrabold text-[var(--color-gold)]">How to Choose a Scent</h1>
      <p>Fresh and aquatic profiles suit daytime and warm weather. Floral blends feel light and bright. Woody and oud profiles offer richer depth for evenings and gatherings.</p>
      <p>Explore <Link href="/perfumes" className="underline text-[var(--color-gold)]">50ml perfumes</Link>, <Link href="/attars" className="underline text-[var(--color-gold)]">attars</Link>, or <Link href="/combos" className="underline text-[var(--color-gold)]">combos</Link>.</p>
    </main>
  );
}
