import type { Metadata } from 'next';
import Link from 'next/link';
import { BUSINESS } from '../../data/business';
import { SHIPPING } from '../../data/shipping';

export const metadata: Metadata = {
  title: 'Terms & Conditions | Crown Perfume & Attar',
  description: 'Online-only catalogue terms, INR pricing, WhatsApp order confirmation, shipping zones, cancellation, and Indian governing law.',
  alternates: { canonical: `${BUSINESS.siteUrl}/terms` },
  openGraph: {
    title: 'Terms & Conditions | Crown Perfume & Attar',
    description: 'Terms governing Crown Perfume & Attar online catalogue and WhatsApp enquiries.',
    url: `${BUSINESS.siteUrl}/terms`,
    type: 'website',
  },
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 text-[var(--text-primary)] space-y-5 text-sm leading-relaxed">
      <nav aria-label="Breadcrumb" className="text-xs font-semibold text-[var(--color-gold)]">
        <Link href="/" className="hover:underline">Home</Link>
        <span className="mx-2">/</span>
        <span>Terms &amp; Conditions</span>
      </nav>
      <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[var(--color-gold)]">Terms &amp; Conditions</h1>
      <p>Crown Perfume &amp; Attar ({BUSINESS.legalName}) operates as an online-only catalogue. All displayed prices are in Indian Rupees (INR).</p>
      <p>Adding items to the Enquiry Bag does not constitute an order or stock reservation. Orders are accepted only after owner confirmation of availability, final price, shipping zone charge (minimum ₹{SHIPPING.minimumChargeInr}, not a flat rate), and payment on WhatsApp.</p>
      <p>Cancellations may be requested on WhatsApp before dispatch. Damaged, leaking, wrong, or missing items are reviewed under our <Link href="/returns" className="underline text-[var(--color-gold)]">Returns &amp; Damage Policy</Link>.</p>
      <p>These terms are governed by the laws of India.</p>
    </main>
  );
}
