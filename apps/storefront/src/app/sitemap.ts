import type { MetadataRoute } from 'next';
import { SIGNATURE_FRAGRANCES } from '@crown/commerce-domain';

const LAST_MODIFIED = new Date('2026-12-28');

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://crownperfumeandattar.com';

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: LAST_MODIFIED },
    { url: `${baseUrl}/perfumes`, lastModified: LAST_MODIFIED },
    { url: `${baseUrl}/attars`, lastModified: LAST_MODIFIED },
    { url: `${baseUrl}/combos`, lastModified: LAST_MODIFIED },
    { url: `${baseUrl}/about`, lastModified: LAST_MODIFIED },
    { url: `${baseUrl}/contact`, lastModified: LAST_MODIFIED },
    { url: `${baseUrl}/faq`, lastModified: LAST_MODIFIED },
    { url: `${baseUrl}/guides`, lastModified: LAST_MODIFIED },
    { url: `${baseUrl}/guides/attar-vs-perfume`, lastModified: LAST_MODIFIED },
    { url: `${baseUrl}/guides/how-to-apply-attar`, lastModified: LAST_MODIFIED },
    { url: `${baseUrl}/guides/how-to-choose-scent`, lastModified: LAST_MODIFIED },
    { url: `${baseUrl}/guides/best-attar-under-400-india`, lastModified: new Date('2026-12-31') },
    { url: `${baseUrl}/guides/perfume-under-800-india`, lastModified: new Date('2026-12-31') },
    { url: `${baseUrl}/guides/crown-perfumes-attar-price-list`, lastModified: new Date('2026-12-31') },
    { url: `${baseUrl}/shipping`, lastModified: LAST_MODIFIED },
    { url: `${baseUrl}/returns`, lastModified: LAST_MODIFIED },
    { url: `${baseUrl}/privacy`, lastModified: LAST_MODIFIED },
    { url: `${baseUrl}/terms`, lastModified: LAST_MODIFIED },
    { url: `${baseUrl}/legal`, lastModified: LAST_MODIFIED },
  ];

  const productRoutes: MetadataRoute.Sitemap = SIGNATURE_FRAGRANCES.map((item) => ({
    url: `${baseUrl}/products/${item.product.slug}`,
    lastModified: LAST_MODIFIED,
  }));

  return [...staticRoutes, ...productRoutes];
}
