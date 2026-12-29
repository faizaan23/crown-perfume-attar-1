import fs from 'node:fs';
import path from 'node:path';

const errors = [];
const check = (cond, msg) => { if (!cond) errors.push(msg); };

const read = (p) => fs.readFileSync(path.resolve(p), 'utf8');

// 1. Verify no old slugs in footer/sitemap/src
const oldSlugs = [
  'gucci-guilty-attar-10ml',
  'aventis-imperial-perfume-50ml',
  'crown-sovereign-1m-perfume-50ml',
  'keswa-attar-10ml',
  'rave-noir-perfume-50ml',
  'hawas-al-bahr-perfume-50ml',
  'hawas-6-perfume-50ml',
  'vampire-blood-perfume-50ml',
  'chishtya-bland-attar-10ml',
];
const footer = read('apps/storefront/src/components/footer.tsx');
const sitemap = read('apps/storefront/src/app/sitemap.ts');
for (const slug of oldSlugs) {
  check(!footer.includes(slug), `Old slug '${slug}' found in footer.tsx`);
  check(!sitemap.includes(slug), `Old slug '${slug}' found in sitemap.ts`);
}

// 2. Legal footer links
for (const req of ['/shipping', '/returns', '/legal']) {
  check(footer.includes(req), `Footer missing required legal link: ${req}`);
}

// 3. Shipping locked decision
const shipping = read('apps/storefront/src/data/shipping.ts');
check(shipping.includes('minimumChargeInr: 99'), 'shipping.ts must lock minimumChargeInr: 99');
check(shipping.includes('isFlatRate: false'), 'shipping.ts must set isFlatRate: false');
check(shipping.includes('codEnabled: false'), 'shipping.ts must disable COD');
check(shipping.includes('freeShippingEnabled: false'), 'shipping.ts must disable free shipping');

// 4. Online-only & address disclosure flag
const biz = read('apps/storefront/src/data/business.ts');
check(biz.includes('shopVisitable: false'), 'business.ts must keep shopVisitable: false');
check(biz.includes('publicDisclosureApproved: false'), 'business.ts must keep publicDisclosureApproved: false');

// 5. No banned terms in public policy/schema copy
const publicFiles = [
  'apps/storefront/src/data/policies.ts',
  'apps/storefront/src/app/llms.txt/route.ts',
  'apps/storefront/src/app/api/aeo/route.ts',
  'apps/storefront/src/app/layout.tsx',
];
const banned = [
  /flat\s*₹?\s*99/i, /\bDRAFT\b/, /pending owner input/i, /\bTODO\b/,
  /\bRave Now\b/i, /\bHawas\b/i, /\bVampire Blood\b/i, /\bChishtya Bland\b/i,
  /\bRasasi\b/i, /\bGucci\b/i, /\bCR7\b/i, /\bUltra Male\b/i,
  /\bCreed\b/i, /\bAvanters\b/i, /\bDiptyiq\b/i, /\bSRK\b/i, /\b1 Million\b/i,
];
publicFiles.push('apps/storefront/src/app/llms-full.txt/route.ts', 'exports/meta-catalogue.csv', 'exports/whatsapp-manual-entry.csv');
for (const f of publicFiles) {
  const txt = read(f);
  for (const re of banned) {
    check(!re.test(txt), `Banned term ${re} found in ${f}`);
  }
}

// 6. Products registry checks (no duplicate slugs)
const domain = read('packages/commerce-domain/src/index.ts');
const slugs = [...domain.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);
const unique = new Set(slugs);
check(slugs.length === unique.size, `Duplicate slugs in commerce-domain (${slugs.length} vs ${unique.size})`);
check(slugs.length >= 27, `Expected >=27 products/combos, found ${slugs.length}`);

// 7. Built HTML JSON-LD check (if .next exists)
const appDir = path.resolve('apps/storefront/.next/server/app');
if (fs.existsSync(appDir)) {
  const walk = (d, out = []) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const full = path.join(d, e.name);
      if (e.isDirectory()) walk(full, out);
      else if (e.name.endsWith('.html')) out.push(full);
    }
    return out;
  };
  let jsonLdCount = 0;
  for (const f of walk(appDir)) {
    const html = fs.readFileSync(f, 'utf8');
    for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      try { JSON.parse(m[1]); jsonLdCount++; } catch (e) { errors.push(`Invalid JSON-LD in ${f}: ${e.message}`); }
    }
  }
  console.log(`JSON-LD checked: ${jsonLdCount} blocks`);
}

if (errors.length > 0) {
  console.error('VALIDATE-CROWN FAILED:');
  for (const e of errors) console.error(' - ' + e);
  process.exit(1);
}
console.log(`VALIDATE-CROWN PASS (${slugs.length} unique slugs, 0 errors).`);
