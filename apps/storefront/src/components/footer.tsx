'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, Truck, MessageCircle, Sparkles, Award, Phone, Instagram } from 'lucide-react';

export function Footer() {
  const [logoError, setLogoError] = useState(false);
  return (
    <footer className="border-t border-[var(--color-gold)]/20 bg-[var(--color-emerald)] text-[var(--color-ivory)]">
      {/* Trust Seals Banner matching official brand promises */}
      <div className="border-b border-[var(--color-gold)]/10 bg-[var(--color-emerald)]/70 py-6">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:grid-cols-3 md:grid-cols-5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 text-[var(--color-gold)]">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-gold)]">
                Quality-Checked
              </h4>
              <p className="text-[11px] text-[var(--color-ivory)]/70">
                Guaranteed genuine formulations
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 text-[var(--color-gold)]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-gold)]">
                Premium Quality
              </h4>
              <p className="text-[11px] text-[var(--color-ivory)]/70">
                Alcohol-free attar oils
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 text-[var(--color-gold)]">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-gold)]">
                Pan-India Delivery
              </h4>
              <p className="text-[11px] text-[var(--color-ivory)]/70">
                Fast doorstep courier dispatch
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 text-[var(--color-gold)]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-gold)]">
                Best Price
              </h4>
              <p className="text-[11px] text-[var(--color-ivory)]/70">
                Listed prices from ₹300
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 col-span-2 sm:col-span-1">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 text-[var(--color-gold)]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-gold)]">
                Trusted Brand
              </h4>
              <p className="text-[11px] text-[var(--color-ivory)]/70">
                Verified customer satisfaction
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Sitemap & Heritage */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Brand & Client Details */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[var(--color-gold)] bg-black/50 p-0.5 shadow-[0_0_18px_rgba(197,160,89,0.35)]">
                {!logoError ? (
                  <img
                    src="/brand/crown-logo.png"
                    alt="Crown Logo"
                    className="h-full w-full rounded-full object-contain object-center"
                    onError={() => setLogoError(true)}
                  />
                ) : (
                  <span className="font-serif text-2xl font-bold text-[var(--color-gold)]">👑</span>
                )}
              </div>
              <div>
                <span className="font-serif text-xl font-bold tracking-widest text-[var(--color-ivory)]">
                  CROWN PERFUME & ATTAR
                </span>
                <p className="font-serif text-xs text-[var(--color-gold)]">
                  Royal Fragrance • Ahmedabad, Gujarat
                </p>
              </div>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[var(--color-ivory)]/75">
              Original Fragrance For Every Moment. Crown Perfume & Attar brings you pure concentrated attars and exquisite luxury perfumes crafted with devotion, high longevity, and accessible pricing.
            </p>

            <div className="mt-4 text-xs text-[var(--color-gold)]/90 font-serif italic">
              "Crown Perfume & Attar — Fragrance that speaks your story"
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="https://wa.me/919825140115?text=Hello%20Crown%20Perfume%20%26%20Attar%2C%20I%20would%20like%20to%20order"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/60 bg-[#25D366]/15 px-4 py-2 text-xs font-semibold text-[#25D366] transition-all hover:bg-[#25D366] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp: 9825140115</span>
              </a>

              <a
                href="tel:+919825140115"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-gold)]/10 px-4 py-2 text-xs font-medium text-[var(--color-gold)] transition-colors hover:bg-[var(--color-gold)] hover:text-black"
              >
                <Phone className="h-4 w-4" />
                <span>Call: 9825140115</span>
              </a>

              <a
                href="https://instagram.com/saiyedfaizan23"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-pink-500/40 bg-pink-500/10 px-4 py-2 text-xs font-medium text-pink-300 transition-colors hover:bg-pink-600 hover:text-white"
              >
                <Instagram className="h-4 w-4" />
                <span>@saiyedfaizan23</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-sm font-semibold tracking-wider text-[var(--color-gold)] mb-4">
              PERFUMES & ATTARS
            </h4>
            <ul className="space-y-2 text-xs text-[var(--color-ivory)]/75">
              <li>
                <Link href="/products/crown-imperial-786-perfume-50ml" className="hover:text-[var(--color-gold)] transition-colors">
                  Crown Imperial 786 (₹786)
                </Link>
              </li>
              <li>
                <Link href="/products/crown-legend-7-perfume-50ml" className="hover:text-[var(--color-gold)] transition-colors">
                  Crown Legend No. 7 (₹500)
                </Link>
              </li>
              <li>
                <Link href="/products/ultra-seduction-perfume-50ml" className="hover:text-[var(--color-gold)] transition-colors">
                  Ultra Seduction (₹650)
                </Link>
              </li>
              <li>
                <Link href="/products/hawas-al-bahr-perfume-50ml" className="hover:text-[var(--color-gold)] transition-colors">
                  Hawas Al-Bahr (₹700)
                </Link>
              </li>
              <li>
                <Link href="/products/ameer-al-oud-attar-10ml" className="hover:text-[var(--color-gold)] transition-colors">
                  Ameer Al Oudh Attar (₹300)
                </Link>
              </li>
              <li>
                <Link href="/products/hajre-aswad-attar-10ml" className="hover:text-[var(--color-gold)] transition-colors">
                  Hajre Aswad Attar (₹300)
                </Link>
              </li>
              <li>
                <Link href="/products/zohrana-attar-10ml" className="hover:text-[var(--color-gold)] transition-colors">
                  Zohrana Nectar (₹350)
                </Link>
              </li>
              <li>
                <Link href="/products/kiswah-attar-10ml" className="hover:text-[var(--color-gold)] transition-colors">
                  Kiswah Attar (₹300)
                </Link>
              </li>
              <li>
                <Link href="/products/chishtya-bland-attar-10ml" className="hover:text-[var(--color-gold)] transition-colors">
                  Chishtiya Darbar Blend (₹550)
                </Link>
              </li>
              <li>
                <Link href="/products/premium-attar-combo-3-attar-10ml" className="font-semibold text-[var(--color-gold)] hover:underline">
                  ★ Majlis-e-Crown 3-Attar Trio (₹786)
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care & Policies */}
          <div>
            <h4 className="font-serif text-sm font-semibold tracking-wider text-[var(--color-gold)] mb-4">
              CUSTOMER CARE
            </h4>
            <ul className="space-y-2.5 text-xs text-[var(--color-ivory)]/75">
              <li>
                <Link href="/#videos" className="hover:text-[var(--color-gold)] transition-colors">
                  Product Reels &amp; Reviews
                </Link>
              </li>
              <li><Link href="/about" className="hover:text-[var(--color-gold)] transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-[var(--color-gold)] transition-colors">Contact</Link></li>
              <li><Link href="/faq" className="hover:text-[var(--color-gold)] transition-colors">FAQ</Link></li>
              <li><Link href="/guides" className="hover:text-[var(--color-gold)] transition-colors">Guides</Link></li>
              <li><Link href="/shipping" className="hover:text-[var(--color-gold)] transition-colors">Shipping &amp; Delivery</Link></li>
              <li><Link href="/returns" className="hover:text-[var(--color-gold)] transition-colors">Returns &amp; Damage</Link></li>
              <li><Link href="/privacy" className="hover:text-[var(--color-gold)] transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-[var(--color-gold)] transition-colors">Terms &amp; Conditions</Link></li>
              <li><Link href="/legal" className="hover:text-[var(--color-gold)] transition-colors">Legal &amp; Grievance</Link></li>
              <li>
                <span className="text-[var(--color-ivory)]/70">
                  Safe & Tamper-Proof Packaging
                </span>
              </li>
              <li>
                <a
                  href="https://wa.me/919825140115"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300"
                >
                  Direct WhatsApp Support
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Closure */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[var(--color-gold)]/15 pt-6 text-[11px] text-[var(--color-ivory)]/60 sm:flex-row">
          <p>© 2026 Crown Perfume &amp; Attar. Promoted by Saiyed Mohammed Faizan (@saiyedfaizan23).</p>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <span className="text-[11px] tracking-wider text-[var(--color-ivory)]/80">
              Crafted by <strong className="font-bold tracking-widest text-white">FAMONA AI</strong>
            </span>
            <a
              href="https://www.instagram.com/famonaai"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow FAMONA AI on Instagram"
              className="group relative inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] p-[1.5px] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_18px_rgba(220,39,67,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f09433] motion-reduce:transform-none motion-reduce:transition-none"
            >
              <span className="inline-flex h-full w-full items-center gap-1.5 rounded-full bg-[#0a0a0a] px-3.5 py-2 sm:py-1.5 text-xs font-bold text-white">
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:scale-[1.08] motion-reduce:transform-none"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
                <span>@famonaai</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
