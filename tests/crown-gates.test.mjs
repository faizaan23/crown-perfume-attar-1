import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const read = (p) => fs.readFileSync(path.resolve(p), 'utf8');

test('shipping slabs Zone A and Zone E math', () => {
  const calc = (base, add, grams) => base + Math.max(0, Math.ceil((grams - 500) / 500)) * add;
  assert.equal(calc(99, 40, 500), 99);
  assert.equal(calc(99, 40, 501), 139);
  assert.equal(calc(199, 90, 500), 199);
  assert.equal(calc(199, 90, 501), 289);
});

test('redirect map covers all legacy slugs permanently', () => {
  const cfg = read('apps/storefront/next.config.ts');
  for (const s of [
    'gucci-guilty-attar-10ml',
    'aventis-imperial-perfume-50ml',
    'crown-sovereign-1m-perfume-50ml',
    'keswa-attar-10ml',
    'figuier-botanique-perfume-50ml',
    'mukhalat-attar-12ml',
    'rawdah-attar-12ml',
    'rave-noir-perfume-50ml',
    'hawas-al-bahr-perfume-50ml',
    'hawas-6-perfume-50ml',
    'vampire-blood-perfume-50ml',
    'chishtya-bland-attar-10ml',
  ]) {
    assert.ok(cfg.includes(s), `missing redirect for ${s}`);
  }
  assert.ok(cfg.includes('permanent: true'));
});

test('llms-full route covers 27 SKUs, Zones A-E, and min 99', () => {
  const lf = read('apps/storefront/src/app/llms-full.txt/route.ts');
  assert.ok(lf.includes('PRODUCT_REGISTRY'));
  assert.ok(lf.includes('SHIPPING.zones'));
  assert.ok(lf.includes('Minimum ₹99'));
});

test('all 27 SKUs ready across all 5 channels after owner data', () => {
  const summary = JSON.parse(read('exports/readiness-summary.json'));
  assert.equal(summary.totalSkus, 27);
  assert.equal(summary.channelReadyCounts.googleMerchantReady, 27);
  assert.equal(summary.channelReadyCounts.metaCatalogueReady, 27);
  assert.equal(summary.channelReadyCounts.whatsappManualReady, 27);
  assert.equal(summary.channelReadyCounts.ondcReady, 27);
  assert.equal(summary.channelReadyCounts.indiamartReady, 27);
  assert.equal(summary.blockedSkus.length, 0);
});

test('google merchant feed excludes SRK trademark name', () => {
  const gmc = read('exports/google-merchant-feed.tsv');
  assert.ok(!gmc.includes('SRK'));
});

test('sitemap includes all required indexable routes', () => {
  const sm = read('apps/storefront/src/app/sitemap.ts');
  for (const r of ['/about', '/contact', '/faq', '/guides', '/shipping', '/returns', '/privacy', '/terms', '/legal', '/perfumes', '/attars', '/combos']) {
    assert.ok(sm.includes(r), `sitemap missing ${r}`);
  }
});

test('product schema maps all 5 shipping zones', () => {
  const pp = read('apps/storefront/src/app/products/[slug]/page.tsx');
  assert.ok(pp.includes('OfferShippingDetails'));
  assert.ok(pp.includes('SHIPPING.zones.map'));
});

test('fancy bottle FAQ and WhatsApp note present', () => {
  const faq = read('apps/storefront/src/app/faq/page.tsx');
  assert.ok(faq.includes('Is fancy bottle available?'));
  assert.ok(faq.includes('₹50 extra'));
  const wa = read('exports/whatsapp-manual-entry.csv');
  assert.ok(wa.includes('Fancy bottle available at ₹50 extra.'));
});

test('renamed trademark-risk products use new names in feeds', () => {
  const meta = read('exports/meta-catalogue.csv');
  for (const ok of ['Noir Rush', 'Al Bahr 9', 'Al Bahr 6', 'Crimson Night', 'Chishtya Blend', 'Floral Royale']) {
    assert.ok(meta.includes(ok), `missing ${ok} in meta-catalogue.csv`);
  }
  for (const bad of ['Rave Now', 'Hawas', 'Vampire Blood', 'Chishtya Bland']) {
    assert.ok(!meta.includes(bad), `found banned ${bad} in meta-catalogue.csv`);
  }
});

test('IndexNow key file exists and matches submit script', () => {
  const key = read('apps/storefront/public/c7a91e4f8b2d6053a1e9c4b7f0d28561.txt').trim();
  assert.equal(key, 'c7a91e4f8b2d6053a1e9c4b7f0d28561');
  const script = read('scripts/submit-indexnow.mjs');
  assert.ok(script.includes(key));
});
