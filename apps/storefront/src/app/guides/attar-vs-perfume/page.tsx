import type { Metadata } from 'next';
import Link from 'next/link';
import { BUSINESS } from '../../../data/business';

export const metadata: Metadata = {
  title: 'Attar vs Spray Perfume | Crown Perfume & Attar',
  description: 'Understand the practical difference between concentrated attar oils and 50ml spray perfumes.',
  alternates: { canonical: `${BUSINESS.siteUrl}/guides/attar-vs-perfume` },
};

export default function AttarVsPerfumePage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 text-[var(--text-primary)] space-y-5 text-sm leading-relaxed">
      <nav aria-label="Breadcrumb" className="text-xs font-semibold text-[var(--color-gold)]">
        <Link href="/">Home</Link> / <Link href="/guides">Guides</Link> / <span>Attar vs Perfume</span>
      </nav>
      <h1 className="font-serif text-3xl font-extrabold text-[var(--color-gold)]">Attar vs Spray Perfume</h1>
      <p>Attars are concentrated fragrance oils without added alcohol, usually rolled onto pulse points in small amounts. Spray perfumes are 50ml atomized sprays suited for wider coverage on clothes.</p>
      <p>Browse our <Link href="/attars" className="underline text-[var(--color-gold)]">attars</Link> or <Link href="/perfumes" className="underline text-[var(--color-gold)]">50ml spray perfumes</Link>, or view <Link href="/combos" className="underline text-[var(--color-gold)]">combos</Link>.</p>
    </main>
  );
}
