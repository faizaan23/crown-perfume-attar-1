# Crown Perfume & Attar — Final Setup Handover

- **Domain:** `https://crownperfumeandattar.com`
- **Repository:** `https://github.com/faizaan23/crown-perfume-attar-1.git` (`main` branch)
- **Live Commit (pre-closeout):** `b80d61e` (feature branch `feat/cloudflare-workers-opennext`)
- **Cloudflare Worker:** `crown-perfume-storefront` (previous version `1f2f5b2b-8e13-4275-b628-a613ed22b319`)
- **Public WhatsApp & Call:** `+91 9825140115` | **Email:** `crownperfumeandattar@gmail.com`

## Cloudflare Edge Settings
- **Always Use HTTPS:** `ON`
- **HSTS:** `OFF`
- **Automatic HTTPS Rewrites:** `ON`
- **WWW Redirect Rule:** `Redirect from WWW to root [Template]` (`https://www.crownperfumeandattar.com/*` -> `https://crownperfumeandattar.com/${1}`, `301`, Preserve query string `ON`)
- **Old Slug Redirects:** `12` permanent `308` redirects in `apps/storefront/next.config.ts`
- **Scanner Protection:** `/wp-config.php` returns `403` at edge

## Sitemap (46 Canonical URLs)
- Home (`1`), Collections (`3`), Products (`27`), Guides (`7` incl. index + 6 guides), Trust/Legal (`8`)
- Guides: `/guides/attar-vs-perfume`, `/guides/how-to-apply-attar`, `/guides/how-to-choose-scent`, `/guides/best-attar-under-400-india`, `/guides/perfume-under-800-india`, `/guides/crown-perfumes-attar-price-list`
- Trust/Legal: `/about`, `/contact`, `/faq`, `/shipping`, `/returns`, `/privacy`, `/terms`, `/legal`

## Schema & Search Console
- `Product 27`, `Offer 27` (`InStock` + `MerchantReturnNotPermitted`), `OfferShippingDetails 135`, `LocalBusiness 0`
- GSC (`sc-domain:crownperfumeandattar.com`): `59` indexed, `43` not indexed (`37` `http://` alternative canonical, `2` redirects, `4` `.woff2` fonts), `20` valid Product snippets, `20` valid Merchant listings, `19` valid Breadcrumbs, `0` invalid
- IndexNow: `HTTP 200` (`46` URLs accepted)

## Google Merchant Center
- **Account ID:** `5949023410` (`Crown Perfume&Attar`)
- **Feed:** `exports/google-merchant-feed.tsv` (Source ID `10808504498`, uploaded `30 Dec 2026 21:11 IST`, `27/27` processed, `0` issues, `27` under review, Free listings `Active`)
- **Shipping:** Zones A–E with 500g weight slabs (`₹99` min) | **Returns:** Not accepted / Never

## Exports & Docs
- Exports (`27/27` ready each): `exports/google-merchant-feed.tsv`, `exports/meta-catalogue.csv`, `exports/whatsapp-manual-entry.csv`, `exports/ondc-readiness.csv`, `exports/indiamart-readiness.csv`
- Content & Linking Docs: `docs/crown-content-pack.md`, `docs/crown-pinterest-pack.csv`, `docs/crown-guide-briefs.md`, `docs/crown-internal-linking-map.md`, `docs/crown-internal-linking-graph.csv`

## Owner Stop Points
- Google Merchant Center initial review (`2027-01-03`)
- GBP public hours verification
- Meta catalogue upload (deferred by owner)
- WhatsApp Business manual phone entry (`+91 9825140115`)
- ONDC & IndiaMART KYC / PAN / bank onboarding
- CA verification of `HSN 3303` (`GST 18%`) vs `HSN 3301`

## Next Check Dates
- **Merchant Center:** `2027-01-03`
- **Google Search Console:** `2027-01-07`
