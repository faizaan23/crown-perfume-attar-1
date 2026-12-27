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
    `- Returns & Damage Policy: ${baseUrl}/returns (unboxing video preferred, not mandatory; owner reviews all claims)`,
    `- Legal / Terms / Privacy: ${baseUrl}/legal`,
    `- Fancy Bottle Option: ₹50 extra per bottle when requested.`,
    '',
    '## Channel Status',
    channelRows,
    '',
    '## Data Exclusions',
    '- No invented GTIN, GSTIN, MRP, cosmetic licence, full ingredient list, ratings, reviews, or stock counts.',
    '- Mukhalat and Rawdha are flagged blocked-size-confirmation pending label-photo verification.',
    '- SRK name is flagged owner-approval-required for trademark clearance.',
    '',
  ].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
    },
  });
}
