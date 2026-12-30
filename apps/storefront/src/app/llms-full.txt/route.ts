import { BUSINESS } from '../../data/business';
import { SHIPPING } from '../../data/shipping';
import { PRODUCT_REGISTRY } from '../../data/products';
import { CHANNELS } from '../../data/channels';

export const dynamic = 'force-static';

export function GET() {
  const baseUrl = BUSINESS.siteUrl;
  const zones = SHIPPING.zones
    .map(
      (z) =>
        `| ${z.id} | ${z.label} | ${z.coverage} | ₹${z.baseInrUpTo500g} | +₹${z.additionalPer500gInr} | ${z.transitBusinessDays} |`
    )
    .join('\n');

  const productRows = PRODUCT_REGISTRY.map(
    (p) =>
      `| ${p.sku} | ${p.name} | ${p.category} | ${p.format} | ₹${p.sellingPriceInr} | ${p.alcoholFree ? 'Yes' : 'No'} | ${p.dataStatus} | ${baseUrl}/products/${p.slug} |`
  ).join('\n');

  const channelRows = CHANNELS.map((c) => `- **${c.channel}** (${c.status}): ${c.note}`).join('\n');

  const body = [
    '# Crown Perfume & Attar — Full Corpus (llms-full.txt)',
    '',
    '## Business Facts',
    `- Brand: ${BUSINESS.displayName}`,
    `- Promoter: ${BUSINESS.promoterName}`,
    `- Model: Online catalogue + WhatsApp enquiry (no online payment gateway, no visitable shop claim)`,
    `- Public Location: ${BUSINESS.publicLocation}`,
    `- WhatsApp & Call: ${BUSINESS.phone} (${BUSINESS.whatsappUrl})`,
    `- Registered Address: 3rd Floor, Ayesha Apartment, Behind Satyam Apartment, Shahibaug, Ahmedabad, Gujarat 380004, India`,
    `- Manufacturer & Packer: Crown Perfume | Country of Origin: India`,
    `- Payment: UPI | Delivery: within one week (7 days) | Retail MOQ: 1`,
    `- Instagram: ${BUSINESS.instagramUrl}`,
    `- Website: ${baseUrl}`,
    '',
    '## Product & Combo Catalogue',
    '| SKU | Name | Category | Format | Displayed Price | Alcohol-Free | Status | URL |',
    '|---|---|---|---|---|---|---|---|',
    productRows,
    '',
    '## Shipping Table (Minimum ₹99, Not Flat Rate)',
    `- Handling / Dispatch: ${SHIPPING.handlingDaysMin}–${SHIPPING.handlingDaysMax} business days`,
    `- Weight Rule: ${SHIPPING.weightRule}`,
    `- COD: Disabled | Free Shipping: Disabled`,
    '',
    '| Zone | Label | Coverage | Up to 500g | Each +500g | Transit |',
    '|---|---|---|---|---|---|',
    zones,
    '',
    '## Policies Summary',
    `- Shipping Policy: ${baseUrl}/shipping`,
    `- Returns & Damage Policy: ${baseUrl}/returns (returns and refunds not offered; damage claims only considered with mandatory unboxing/opening video within 48 hours)`,
    `- Legal / Terms / Privacy: ${baseUrl}/legal`,
    `- Price List Guide (27 SKUs): ${baseUrl}/guides/crown-perfumes-attar-price-list`,
    `- Best Attar Under ₹400: ${baseUrl}/guides/best-attar-under-400-india`,
    `- Perfume Under ₹800: ${baseUrl}/guides/perfume-under-800-india`,
    `- Fancy Bottle Option: ₹50 extra per bottle when requested.`,
    '',
    '## Channel Status',
    channelRows,
    '',
    '## Data Exclusions',
    '- No invented GTIN, GSTIN, MRP, cosmetic licence, full ingredient list, ratings, reviews, or stock counts.',
    '',
  ].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
    },
  });
}
