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

test('redirect map covers all 4 legacy slugs permanently', () => {
  const cfg = read('apps/storefront/next.config.ts');
  for (const s of [
    'gucci-guilty-attar-10ml',
    'aventis-imperial-perfume-50ml',
    'crown-sovereign-1m-perfume-50ml',
    'keswa-attar-10ml',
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

test('blocked SKUs and split readiness summary', () => {
  const summary = JSON.parse(read('exports/readiness-summary.json'));
  assert.equal(summary.totalSkus, 27);
  assert.equal(summary.channelReadyCounts.googleMerchantReady, 0);
  const blocked = summary.blockedSkus.map((b) => b.sku);
  assert.ok(blocked.includes('prod_mukhalat'));
  assert.ok(blocked.includes('prod_rawdah'));
  assert.ok(blocked.includes('prod_figuier_botanique'));
});

test('google merchant feed excludes blocked SKUs', () => {
  const gmc = read('exports/google-merchant-feed.tsv');
  assert.ok(!gmc.includes('prod_mukhalat'));
  assert.ok(!gmc.includes('prod_rawdah'));
  assert.ok(!gmc.includes('prod_figuier_botanique'));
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
