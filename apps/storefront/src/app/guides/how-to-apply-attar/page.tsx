import type { Metadata } from 'next';
import Link from 'next/link';
import { BUSINESS } from '../../../data/business';

export const metadata: Metadata = {
  title: 'How to Apply Attar | Crown Perfume & Attar',
  description: 'Simple practical tips for applying roll-on attar oils cleanly.',
  alternates: { canonical: `${BUSINESS.siteUrl}/guides/how-to-apply-attar` },
};

export default function HowToApplyAttarPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 text-[var(--text-primary)] space-y-5 text-sm leading-relaxed">
      <nav aria-label="Breadcrumb" className="text-xs font-semibold text-[var(--color-gold)]">
        <Link href="/">Home</Link> / <Link href="/guides">Guides</Link> / <span>How to Apply Attar</span>
      </nav>
      <h1 className="font-serif text-3xl font-extrabold text-[var(--color-gold)]">How to Apply Attar</h1>
      <p>Start with a small amount on clean pulse points (wrists or behind ears). Avoid rubbing aggressively after application. Test a small patch first if you have sensitive skin.</p>
      <p>Explore our <Link href="/attars" className="underline text-[var(--color-gold)]">attar collection</Link> or message us on WhatsApp for help.</p>
    </main>
  );
}
