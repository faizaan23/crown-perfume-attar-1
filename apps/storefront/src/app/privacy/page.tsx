import type { Metadata } from 'next';
import Link from 'next/link';
import { BUSINESS } from '../../data/business';

export const metadata: Metadata = {
  title: 'Privacy Policy | Crown Perfume & Attar',
  description: 'How Crown Perfume & Attar handles enquiry data, local browser storage, WhatsApp handoff, retention, and your privacy rights.',
  alternates: { canonical: `${BUSINESS.siteUrl}/privacy` },
  openGraph: {
    title: 'Privacy Policy | Crown Perfume & Attar',
    description: 'Data collection, purpose, retention, and user privacy rights for Crown Perfume & Attar.',
    url: `${BUSINESS.siteUrl}/privacy`,
    type: 'website',
  },
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 text-[var(--text-primary)] space-y-5 text-sm leading-relaxed">
      <nav aria-label="Breadcrumb" className="text-xs font-semibold text-[var(--color-gold)]">
        <Link href="/" className="hover:underline">Home</Link>
        <span className="mx-2">/</span>
        <span>Privacy Policy</span>
      </nav>
      <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[var(--color-gold)]">Privacy Policy</h1>
      <p>Your Enquiry Bag and theme preference are stored locally in your browser. This website does not collect card details or run third-party ad trackers.</p>
      <p>When you send an enquiry on WhatsApp, you voluntarily share your message, name, and delivery PIN/address only as needed to confirm availability, calculate shipping, and coordinate courier dispatch.</p>
      <p>We share necessary delivery details only with the courier or payment verification party required to fulfil your confirmed request. We retain enquiry records only as long as reasonably required for support and compliance.</p>
      <p>To request correction or deletion of your enquiry details, contact <a href={`mailto:${BUSINESS.email}`} className="underline text-[var(--color-gold)]">{BUSINESS.email}</a> or WhatsApp {BUSINESS.phone}.</p>
    </main>
  );
}
