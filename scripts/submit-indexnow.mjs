import fs from 'node:fs';
import path from 'node:path';

const HOST = 'crownperfumeandattar.com';
const KEY = 'c7a91e4f8b2d6053a1e9c4b7f0d28561';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SUBMIT = process.argv.includes('--submit');

const sitemapUrl = `https://${HOST}/sitemap.xml`;
const xml = await fetch(sitemapUrl).then((r) => {
  if (!r.ok) throw new Error(`Failed to fetch ${sitemapUrl}: ${r.status}`);
  return r.text();
});
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1].trim())
  .filter((u) => u.startsWith(`https://${HOST}/`));

const payload = { host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList };

if (!SUBMIT) {
  console.log(`INDEXNOW DRY-RUN: ${urlList.length} URLs ready for ${HOST}`);
  console.log(`KEY_LOCATION: ${KEY_LOCATION}`);
  process.exit(0);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});
console.log(`INDEXNOW SUBMIT: HTTP ${res.status} (${urlList.length} URLs)`);
if (!res.ok && res.status !== 202) {
  console.error(await res.text());
  process.exit(1);
}
