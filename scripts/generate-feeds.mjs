import fs from 'node:fs';
import path from 'node:path';

const BASE_URL = 'https://crownperfumeandattar.com';
const OUT_DIR = path.resolve('exports');
fs.mkdirSync(OUT_DIR, { recursive: true });

// Read canonical catalogue source
const src = fs.readFileSync(path.resolve('packages/commerce-domain/src/index.ts'), 'utf8');
const re =
  /id:\s*'([^']+)'[\s\S]*?slug:\s*'([^']+)'[\s\S]*?name:\s*'([^']+)'[\s\S]*?posterName:\s*'([^']+)'[\s\S]*?subtitle:\s*'([^']*)'[\s\S]*?category:\s*'([^']+)'[\s\S]*?imageUrl:\s*'([^']+)'[\s\S]*?format:\s*'([^']+)',\s*priceInPaise:\s*(\d+)/g;

const SIZE_BLOCKED = new Set([]);
const NAME_RISK = new Set([]);

const items = [];
let m;
while ((m = re.exec(src)) !== null) {
  const [, id, slug, name, posterName, subtitle, category, imageUrl, format, paise] = m;
  items.push({
    sku: id,
    slug,
    name: posterName || name,
    subtitle,
    category,
    imageUrl,
    format,
    priceInr: Math.round(Number(paise) / 100),
    feedReady: !SIZE_BLOCKED.has(id) && !NAME_RISK.has(id),
    blockedReason: SIZE_BLOCKED.has(id)
      ? 'blocked-size-confirmation'
      : NAME_RISK.has(id)
        ? 'owner-approval-required-trademark'
        : null,
  });
}

const readyItems = items.filter((i) => i.feedReady);
const escCsv = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;

// 1. Google Merchant TSV (feed-ready items only)
const gmcHeader = [
  'id', 'title', 'description', 'link', 'image_link', 'availability', 'price',
  'brand', 'condition', 'mpn', 'identifier_exists', 'product_type', 'size',
].join('\t');
const gmcRows = readyItems.map((i) =>
  [
    i.sku,
    `${i.name} (${i.format})`,
    `${i.name} — ${i.subtitle}. Shipping starts at INR 99.`,
    `${BASE_URL}/products/${i.slug}`,
    `${BASE_URL}${i.imageUrl}`,
    'in_stock',
    `${i.priceInr}.00 INR`,
    'Crown Perfume & Attar',
    'new',
    i.sku,
    'no',
    i.category,
    i.format,
  ].join('\t')
);
fs.writeFileSync(path.join(OUT_DIR, 'google-merchant-feed.tsv'), [gmcHeader, ...gmcRows].join('\n'));

// 2. Meta Catalogue CSV
const metaHeader = 'id,title,description,availability,condition,price,link,image_link,brand,size,product_type';
const metaRows = readyItems.map((i) =>
  [
    i.sku,
    `${i.name} ${i.format}`.slice(0, 64),
    `${i.subtitle}. WhatsApp enquiry: +91 9825140115.`,
    'in stock',
    'new',
    `${i.priceInr}.00 INR`,
    `${BASE_URL}/products/${i.slug}`,
    `${BASE_URL}${i.imageUrl}`,
    'Crown Perfume & Attar',
    i.format,
    i.category,
  ].map(escCsv).join(',')
);
fs.writeFileSync(path.join(OUT_DIR, 'meta-catalogue.csv'), [metaHeader, ...metaRows].join('\n'));

// 3. WhatsApp Catalogue CSVs (split manual-entry vs blocked)
const waHeader = 'sku,name,price_inr,format,category,description,link,image_link,whatsapp_manual_ready,blocked_reasons';
const toWaRow = (i) => {
  const fancyNote = i.category !== 'combo_offer' ? ' Fancy bottle available at ₹50 extra.' : '';
  return [i.sku, i.name, i.priceInr, i.format, i.category, `${i.subtitle}.${fancyNote}`, `${BASE_URL}/products/${i.slug}`, `${BASE_URL}${i.imageUrl}`, i.feedReady, i.blockedReason ?? '']
    .map(escCsv)
    .join(',');
};
fs.writeFileSync(path.join(OUT_DIR, 'whatsapp-manual-entry.csv'), [waHeader, ...items.filter((i) => i.feedReady).map(toWaRow)].join('\n'));
fs.writeFileSync(path.join(OUT_DIR, 'whatsapp-blocked.csv'), [waHeader, ...items.filter((i) => !i.feedReady).map(toWaRow)].join('\n'));

// 4. ONDC & IndiaMART Readiness CSVs (all blocked pending legal/weight/MRP fields)
const ondcHeader = 'sku,name,price_inr,ondc_ready,blocked_reasons';
const ondcRows = items.map((i) =>
  [i.sku, i.name, i.priceInr, false, ['missing_mrp', 'missing_packed_weight', 'missing_hsn', i.blockedReason].filter(Boolean).join('|')]
    .map(escCsv)
    .join(',')
);
fs.writeFileSync(path.join(OUT_DIR, 'ondc-readiness.csv'), [ondcHeader, ...ondcRows].join('\n'));

const imHeader = 'sku,name,price_inr,indiamart_ready,blocked_reasons';
const imRows = items.map((i) =>
  [i.sku, i.name, i.priceInr, false, ['missing_role_verification', 'missing_moq', 'missing_packaging', 'missing_payment_terms', 'missing_delivery_time', 'missing_price_type', i.blockedReason].filter(Boolean).join('|')]
    .map(escCsv)
    .join(',')
);
fs.writeFileSync(path.join(OUT_DIR, 'indiamart-readiness.csv'), [imHeader, ...imRows].join('\n'));

// 5. Readiness Summary JSON
fs.writeFileSync(
  path.join(OUT_DIR, 'readiness-summary.json'),
  JSON.stringify(
    {
      generatedAt: '2026-12-28',
      totalSkus: items.length,
      channelReadyCounts: {
        googleMerchantReady: 0, // blocked: missing MRP, manufacturer/packer, packed weight, dimensions
        metaCatalogueReady: readyItems.length,
        whatsappManualReady: readyItems.length,
        ondcReady: 0,
        indiamartReady: 0,
      },
      blockedSkus: items.filter((i) => !i.feedReady).map((i) => ({ sku: i.sku, name: i.name, blockedReasons: [i.blockedReason] })),
      shippingMinimumInr: 99,
      isFlatRate: false,
      codEnabled: false,
    },
    null,
    2
  )
);

console.log(
  `FEEDS GENERATED: total=${items.length}, googleMerchantReady=0, metaCatalogueReady=${readyItems.length}, whatsappManualReady=${readyItems.length}, ondcReady=0, indiamartReady=0, blocked=${items.length - readyItems.length}`
);
