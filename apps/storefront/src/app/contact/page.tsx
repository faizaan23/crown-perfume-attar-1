import type { Metadata } from 'next';
import Link from 'next/link';
import { BUSINESS } from '../../data/business';
import { SHIPPING } from '../../data/shipping';

export const metadata: Metadata = {
  title: 'Contact Us | Crown Perfume & Attar',
  description: 'Contact Crown Perfume & Attar on WhatsApp (+91-9825140115), email (crownperfumeandattar@gmail.com), or Instagram (@saiyedfaizan23).',
  alternates: { canonical: `${BUSINESS.siteUrl}/contact` },
  openGraph: {
    title: 'Contact Us | Crown Perfume & Attar',
    description: 'WhatsApp enquiry, email, and Instagram contact for Crown Perfume & Attar.',
    url: `${BUSINESS.siteUrl}/contact`,
    type: 'website',
  },
};

export default function ContactPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${BUSINESS.siteUrl}/#organization`,
        name: BUSINESS.displayName,
        alternateName: ['Crown Perfumes', 'Crown Attar', 'Crown Perfumes Attar'],
        legalName: BUSINESS.legalName,
        url: BUSINESS.siteUrl,
        telephone: BUSINESS.phone,
        email: BUSINESS.email,
        paymentAccepted: 'UPI',
        logo: `${BUSINESS.siteUrl}${BUSINESS.logoPath}`,
        sameAs: [BUSINESS.instagramUrl, BUSINESS.whatsappUrl],
      },
      {
        '@type': 'WebSite',
        '@id': `${BUSINESS.siteUrl}/#website`,
        name: BUSINESS.displayName,
        alternateName: ['Crown Perfumes', 'Crown Attar', 'Crown Perfumes Attar'],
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
        <span>Contact</span>
      </nav>
      <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[var(--color-gold)]">Contact Us</h1>
      <p className="text-sm leading-relaxed">
        Crown Perfume &amp; Attar operates online only from {BUSINESS.publicLocation}. Reach us directly using the details below.
      </p>
      <dl className="grid grid-cols-1 gap-4 rounded-2xl border border-[var(--color-gold)]/30 p-6 sm:grid-cols-2 text-sm">
        <div>
          <dt className="text-xs uppercase font-bold text-[var(--color-gold)]">WhatsApp &amp; Call</dt>
          <dd><a href={BUSINESS.whatsappUrl} className="underline">{BUSINESS.phone}</a></dd>
        </div>
        <div>
          <dt className="text-xs uppercase font-bold text-[var(--color-gold)]">Email</dt>
          <dd><a href={`mailto:${BUSINESS.email}`} className="underline">{BUSINESS.email}</a></dd>
        </div>
        <div>
          <dt className="text-xs uppercase font-bold text-[var(--color-gold)]">Instagram</dt>
          <dd><a href={BUSINESS.instagramUrl} className="underline">@saiyedfaizan23</a></dd>
        </div>
        <div>
          <dt className="text-xs uppercase font-bold text-[var(--color-gold)]">Dispatch Summary</dt>
          <dd>Handling {SHIPPING.handlingDaysMin}–{SHIPPING.handlingDaysMax} business days. Shipping starts at ₹{SHIPPING.minimumChargeInr}.</dd>
        </div>
      </dl>
    </main>
  );
}
