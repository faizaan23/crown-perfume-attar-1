import type { Metadata } from 'next';
import Link from 'next/link';
import { BUSINESS } from '../../data/business';
import { SHIPPING } from '../../data/shipping';

export const metadata: Metadata = {
  title: 'FAQ | Crown Perfume & Attar',
  description: 'Answers about WhatsApp ordering, shipping zones starting at ₹99, dispatch time, payment, returns, and attar vs perfume.',
  alternates: { canonical: `${BUSINESS.siteUrl}/faq` },
  openGraph: {
    title: 'FAQ | Crown Perfume & Attar',
    description: 'Common questions about Crown Perfume & Attar orders, shipping zones, and products.',
    url: `${BUSINESS.siteUrl}/faq`,
    type: 'website',
  },
};

const FAQS = [
  { q: 'Is Crown Perfumes the same as Crown Perfume & Attar?', a: 'Yes. Crown Perfume & Attar (also searched as Crown Perfumes and Crown Attar) is our official online store in India. Manufacturer and packer: Crown Perfume.' },
  { q: 'How do I order?', a: 'Select products in your Enquiry Bag and send the summary on WhatsApp (+91-9825140115). Availability, shipping charge, and payment details are confirmed before acceptance.' },
  { q: 'What are the shipping charges?', a: `Shipping starts at ₹${SHIPPING.minimumChargeInr} minimum (not a flat rate). Rates vary by Zone A–E and the higher of packed or volumetric weight.` },
  { q: 'How long does dispatch take?', a: `Handling and dispatch take ${SHIPPING.handlingDaysMin}–${SHIPPING.handlingDaysMax} business days after confirmation.` },
  { q: 'Is COD available?', a: 'No. Cash on Delivery is disabled. Payment is accepted via UPI after WhatsApp confirmation.' },
  { q: 'What is the delivery time?', a: 'Orders are delivered within one week (7 days) of confirmation across India.' },
  { q: 'What is the return and refund policy?', a: 'Returns and refunds are not offered. Damage claims only are considered with a mandatory unboxing/opening video submitted on WhatsApp within 48 hours of delivery.' },
  { q: 'Are displayed prices MRP or selling price?', a: 'Displayed prices are selling prices (MRP equals selling price). No fake discounts or strike-through prices are shown.' },
  { q: 'Who manufactures and packs Crown products?', a: 'Manufacturer and packer: Crown Perfume. Country of origin: India.' },
  { q: 'What is the difference between attar and spray perfume?', a: 'Attars are concentrated alcohol-free oils applied to skin or pulse points. Spray perfumes are 50ml mist sprays.' },
  { q: 'How should I store attars and perfumes?', a: 'Keep bottles tightly capped in a cool, dry place away from direct sunlight.' },
  { q: 'Is fancy bottle available?', a: 'Yes, fancy bottle option is ₹50 extra on eligible attar and perfume orders. Confirm on WhatsApp before dispatch.' },
];

export default function FaqPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 text-[var(--text-primary)] space-y-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }} />
      <nav aria-label="Breadcrumb" className="text-xs font-semibold text-[var(--color-gold)]">
        <Link href="/" className="hover:underline">Home</Link>
        <span className="mx-2">/</span>
        <span>FAQ</span>
      </nav>
      <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[var(--color-gold)]">Frequently Asked Questions</h1>
      <div className="space-y-3">
        {FAQS.map((f) => (
          <details key={f.q} open className="rounded-xl border border-[var(--color-gold)]/25 p-4">
            <summary className="cursor-pointer font-serif text-lg font-bold">{f.q}</summary>
            <p className="mt-2 text-sm opacity-90">{f.a}</p>
          </details>
        ))}
      </div>
      <div className="text-sm">
        Need help? <Link href="/contact" className="underline text-[var(--color-gold)] font-semibold">Contact us</Link> or message <a href={BUSINESS.whatsappUrl} className="underline text-[var(--color-gold)] font-semibold">WhatsApp</a>.
      </div>
    </main>
  );
}
