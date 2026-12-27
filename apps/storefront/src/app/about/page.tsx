import type { Metadata } from 'next';
import Link from 'next/link';
import { BUSINESS } from '../../data/business';

export const metadata: Metadata = {
  title: 'About Us | Crown Perfume & Attar',
  description: 'Learn about Crown Perfume & Attar, an online-only fragrance catalogue and WhatsApp enquiry business based in Ahmedabad, Gujarat, India.',
  alternates: { canonical: `${BUSINESS.siteUrl}/about` },
  openGraph: {
    title: 'About Us | Crown Perfume & Attar',
    description: 'Online-only attar and spray perfume catalogue with WhatsApp enquiry from Ahmedabad, Gujarat.',
    url: `${BUSINESS.siteUrl}/about`,
    type: 'website',
  },
};

export default function AboutPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${BUSINESS.siteUrl}/#organization`,
        name: BUSINESS.displayName,
        legalName: BUSINESS.legalName,
        url: BUSINESS.siteUrl,
        telephone: BUSINESS.phone,
        email: BUSINESS.email,
        logo: `${BUSINESS.siteUrl}${BUSINESS.logoPath}`,
        sameAs: [BUSINESS.instagramUrl, BUSINESS.whatsappUrl],
      },
      {
        '@type': 'WebSite',
        '@id': `${BUSINESS.siteUrl}/#website`,
        name: BUSINESS.displayName,
        url: BUSINESS.siteUrl,
      },
    ],
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 text-[var(--text-primary)] space-y-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <nav aria-label="Breadcrumb" className="text-xs font-semibold text-[var(--color-gold)]">
        <Link href="/" className="hover:underline">Home</Link>
        <span className="mx-2">/</span>
        <span>About</span>
      </nav>
      <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[var(--color-gold)]">About Crown Perfume &amp; Attar</h1>
      <p className="text-sm leading-relaxed">
        Crown Perfume &amp; Attar (legal name: {BUSINESS.legalName}) is an online-only fragrance catalogue based in {BUSINESS.publicLocation}. We offer alcohol-free attar oils and 50ml spray perfumes sourced and packaged in India.
      </p>
      <p className="text-sm leading-relaxed">
        All enquiries and confirmations happen directly on WhatsApp ({BUSINESS.phone}). There is no customer-visitable retail shop claim on this website.
      </p>
      <div className="flex flex-wrap gap-3 pt-2">
        <Link href="/perfumes" className="rounded-full border border-[var(--color-gold)] px-4 py-2 text-xs font-bold text-[var(--color-gold)]">Browse Perfumes</Link>
        <Link href="/attars" className="rounded-full border border-[var(--color-gold)] px-4 py-2 text-xs font-bold text-[var(--color-gold)]">Browse Attars</Link>
        <Link href="/combos" className="rounded-full border border-[var(--color-gold)] px-4 py-2 text-xs font-bold text-[var(--color-gold)]">View Combos</Link>
      </div>
    </main>
  );
}
