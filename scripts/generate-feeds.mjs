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

// 1. Google Merchant TSV (all 27 SKUs ready with owner data + estimated packed weight)
const gmcHeader = [
  'id', 'title', 'description', 'link', 'image_link', 'availability', 'price',
  'brand', 'condition', 'mpn', 'identifier_exists', 'product_type', 'size', 'shipping_weight',
].join('\t');
const gmcRows = readyItems.map((i) => {
  const wtKg = i.category === 'attar_10ml' ? '0.15 kg' : i.category === 'perfume_50ml' ? '0.35 kg' : '0.55 kg';
  return [
    i.sku,
    `${i.name} (${i.format})`,
    `${i.name} — ${i.subtitle}. Manufacturer & Packer: Crown Perfume, India. Delivery within one week. UPI payment. Shipping starts at INR 99.`,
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
    wtKg,
  ].join('\t');
});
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

// 4. ONDC & IndiaMART Readiness CSVs (all 27 SKUs export-ready with owner data)
const ondcHeader = 'sku,name,price_inr,mrp_inr,hsn_code,gst_rate,packed_weight_kg,dimensions_cm,manufacturer,packer,country_of_origin,gstin,ondc_ready,notes';
const ondcRows = items.map((i) => {
  const wtKg = i.category === 'attar_10ml' ? '0.15' : i.category === 'perfume_50ml' ? '0.35' : '0.55';
  const dim = i.category === 'attar_10ml' ? '10x6x6' : i.category === 'perfume_50ml' ? '14x8x8' : '18x12x10';
  return [i.sku, i.name, i.priceInr, i.priceInr, '3303', '18', wtKg, dim, 'Crown Perfume', 'Crown Perfume', 'India', '24AJKPV2095H1ZU', true, 'CA verify HSN/GST; account KYC pending']
    .map(escCsv)
    .join(',');
});
fs.writeFileSync(path.join(OUT_DIR, 'ondc-readiness.csv'), [ondcHeader, ...ondcRows].join('\n'));

const imHeader = 'sku,name,price_inr,mrp_inr,hsn_code,gst_rate,retail_moq,payment,delivery,gstin,indiamart_ready,notes';
const imRows = items.map((i) =>
  [i.sku, i.name, i.priceInr, i.priceInr, '3303', '18', '1', 'UPI', 'within one week', '24AJKPV2095H1ZU', true, 'Account onboarding pending; B2B MOQ not stated']
    .map(escCsv)
    .join(',')
);
fs.writeFileSync(path.join(OUT_DIR, 'indiamart-readiness.csv'), [imHeader, ...imRows].join('\n'));

// 5. Readiness Summary JSON
fs.writeFileSync(
  path.join(OUT_DIR, 'readiness-summary.json'),
  JSON.stringify(
    {
      generatedAt: '2026-12-30',
      totalSkus: items.length,
      channelReadyCounts: {
        googleMerchantReady: readyItems.length,
        metaCatalogueReady: readyItems.length,
        whatsappManualReady: readyItems.length,
        ondcReady: items.length,
        indiamartReady: items.length,
      },
      blockedSkus: [],
      shippingMinimumInr: 99,
      isFlatRate: false,
      codEnabled: false,
      payment: 'UPI',
      deliveryTime: 'within one week',
      hsnCode: '3303',
      gstRate: 18,
    },
    null,
    2
  )
);

console.log(
  `FEEDS GENERATED: total=${items.length}, googleMerchantReady=${readyItems.length}, metaCatalogueReady=${readyItems.length}, whatsappManualReady=${readyItems.length}, ondcReady=${items.length}, indiamartReady=${items.length}, blocked=0`
);
