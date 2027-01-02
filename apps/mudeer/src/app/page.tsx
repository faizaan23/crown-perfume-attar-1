'use client';

import React, { useState } from 'react';
import { SIGNATURE_FRAGRANCES } from '@crown/commerce-domain';

const ZONES = [
  { id: 'A', label: 'Zone A — Ahmedabad (380xxx)', base: 99, add: 40, days: '1–2 days' },
  { id: 'B', label: 'Zone B — Rest of Gujarat', base: 119, add: 50, days: '2–4 days' },
  { id: 'C', label: 'Zone C — West & Central India', base: 139, add: 60, days: '3–5 days' },
  { id: 'D', label: 'Zone D — Rest of India', base: 159, add: 70, days: '4–7 days' },
  { id: 'E', label: 'Zone E — NE / J&K / Remote', base: 199, add: 90, days: '6–10 days' },
];

export default function MudeerDashboardPage() {
  const [tab, setTab] = useState<'overview' | 'intelligence' | 'prices' | 'shipping' | 'upload'>('overview');
  const [prices, setPrices] = useState<Record<string, number>>(() => {
    const m: Record<string, number> = {};
    for (const item of SIGNATURE_FRAGRANCES) {
      m[item.product.id] = Math.round((item.variants[0]?.priceInPaise ?? 0) / 100);
    }
    return m;
  });
  const [copied, setCopied] = useState(false);
  const [zoneId, setZoneId] = useState('A');
  const [weightGrams, setWeightGrams] = useState(500);
  const [optUrl, setOptUrl] = useState<string | null>(null);
  const [optStats, setOptStats] = useState<{ origKB: number; optKB: number; name: string } | null>(null);

  const perfumeItems = SIGNATURE_FRAGRANCES.filter((i) => i.product.category === 'perfume_50ml');
  const attarItems = SIGNATURE_FRAGRANCES.filter((i) => i.product.category === 'attar_10ml');
  const comboItems = SIGNATURE_FRAGRANCES.filter((i) => i.product.category === 'combo_offer');
  const perfumes = perfumeItems.length;
  const attars = attarItems.length;
  const combos = comboItems.length;
  const avgPrice = (items: typeof SIGNATURE_FRAGRANCES) =>
    Math.round(items.reduce((s, i) => s + (prices[i.product.id] ?? 0), 0) / (items.length || 1));
  const familyCounts = SIGNATURE_FRAGRANCES.reduce<Record<string, number>>((acc, i) => {
    acc[i.product.olfactoryFamily] = (acc[i.product.olfactoryFamily] ?? 0) + 1;
    return acc;
  }, {});
  const topFamilies = Object.entries(familyCounts).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const fancyEligible = perfumes + attars;

  const zone = ZONES.find((z) => z.id === zoneId) ?? ZONES[0]!;
  const extraSlabs = Math.max(0, Math.ceil((weightGrams - 500) / 500));
  const shippingCost = zone.base + extraSlabs * zone.add;

  const copyJson = () => {
    const out = SIGNATURE_FRAGRANCES.map((i) => ({
      id: i.product.id,
      slug: i.product.slug,
      name: i.product.name,
      category: i.product.category,
      sellingPriceInr: prices[i.product.id] ?? 0,
      mrpInr: prices[i.product.id] ?? 0,
      hsnCode: '3303',
      gstRate: 18,
    }));
    navigator.clipboard.writeText(JSON.stringify(out, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const origKB = Math.round(file.size / 1024);
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const scale = img.width > 720 ? 720 / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const out = canvas.toDataURL('image/webp', 0.78);
        setOptUrl(out);
        setOptStats({ origKB, optKB: Math.round((out.length * 3) / 4 / 1024), name: file.name.replace(/\.[^.]+$/, '.webp') });
      };
      img.src = ev.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const btn = (active: boolean): React.CSSProperties => ({
    padding: '8px 16px',
    borderRadius: 999,
    border: '1px solid #D4AF37',
    background: active ? '#D4AF37' : 'transparent',
    color: active ? '#03120d' : '#D4AF37',
    fontWeight: 700,
    fontSize: 12,
    cursor: 'pointer',
  });

  const card: React.CSSProperties = {
    border: '1px solid rgba(212,175,55,0.3)',
    borderRadius: 14,
    padding: 16,
    background: 'rgba(6,35,26,0.6)',
  };

  return (
    <main style={{ maxWidth: 1080, margin: '0 auto', padding: '28px 16px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, borderBottom: '1px solid rgba(212,175,55,0.25)', paddingBottom: 16, marginBottom: 24 }}>
        <div>
          <h1 style={{ margin: 0, color: '#D4AF37', fontSize: 26 }}>Crown Mudeer Portal</h1>
          <p style={{ margin: '4px 0 0', fontSize: 12, opacity: 0.75 }}>Isolated Owner Dashboard • WhatsApp-First • UPI • Zones A–E</p>
        </div>
        <span style={{ fontSize: 11, padding: '4px 10px', borderRadius: 999, border: '1px solid #25D366', color: '#25D366' }}>
          Private / noindex / no-store
        </span>
      </header>

      <nav style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
        <button type="button" style={btn(tab === 'overview')} onClick={() => setTab('overview')}>Overview</button>
        <button type="button" style={btn(tab === 'intelligence')} onClick={() => setTab('intelligence')}>Smart Intelligence</button>
        <button type="button" style={btn(tab === 'prices')} onClick={() => setTab('prices')}>Price Editor ({SIGNATURE_FRAGRANCES.length})</button>
        <button type="button" style={btn(tab === 'shipping')} onClick={() => setTab('shipping')}>Shipping Calculator</button>
        <button type="button" style={btn(tab === 'upload')} onClick={() => setTab('upload')}>WebP Compressor</button>
      </nav>

      {tab === 'overview' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
          <div style={card}><div style={{ fontSize: 11, opacity: 0.7 }}>TOTAL SKUs</div><div style={{ fontSize: 32, fontWeight: 800, color: '#D4AF37' }}>{SIGNATURE_FRAGRANCES.length}</div></div>
          <div style={card}><div style={{ fontSize: 11, opacity: 0.7 }}>50ML PERFUMES</div><div style={{ fontSize: 32, fontWeight: 800 }}>{perfumes}</div></div>
          <div style={card}><div style={{ fontSize: 11, opacity: 0.7 }}>10ML ATTARS</div><div style={{ fontSize: 32, fontWeight: 800 }}>{attars}</div></div>
          <div style={card}><div style={{ fontSize: 11, opacity: 0.7 }}>COMBO SETS</div><div style={{ fontSize: 32, fontWeight: 800 }}>{combos}</div></div>
          <div style={{ ...card, gridColumn: '1 / -1', fontSize: 13, lineHeight: 1.7 }}>
            <div><strong>WhatsApp &amp; Call:</strong> +91 9825140115 | <strong>Email:</strong> crownperfumeandattar@gmail.com</div>
            <div><strong>Payment:</strong> UPI | <strong>Delivery:</strong> Within one week | <strong>Returns:</strong> Damage only (mandatory opening video)</div>
            <div><strong>Channels Ready:</strong> Google Merchant (27/27), Meta (27/27), WhatsApp (27/27), ONDC (27/27), IndiaMART (27/27)</div>
          </div>
        </div>
      )}

      {tab === 'intelligence' && (
        <div style={{ display: 'grid', gap: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 12 }}>
            <div style={card}><div style={{ fontSize: 11, opacity: 0.7 }}>AVG PERFUME PRICE</div><div style={{ fontSize: 28, fontWeight: 800, color: '#D4AF37' }}>₹{avgPrice(perfumeItems)}</div><div style={{ fontSize: 11, opacity: 0.65 }}>50ml • {perfumes} SKUs</div></div>
            <div style={card}><div style={{ fontSize: 11, opacity: 0.7 }}>AVG ATTAR PRICE</div><div style={{ fontSize: 28, fontWeight: 800, color: '#D4AF37' }}>₹{avgPrice(attarItems)}</div><div style={{ fontSize: 11, opacity: 0.65 }}>10ml • {attars} SKUs</div></div>
            <div style={card}><div style={{ fontSize: 11, opacity: 0.7 }}>FANCY BOTTLE (+₹50)</div><div style={{ fontSize: 28, fontWeight: 800 }}>{fancyEligible}</div><div style={{ fontSize: 11, opacity: 0.65 }}>Eligible single SKUs</div></div>
            <div style={card}><div style={{ fontSize: 11, opacity: 0.7 }}>GSC INDEXED (VERIFIED)</div><div style={{ fontSize: 28, fontWeight: 800, color: '#25D366' }}>59</div><div style={{ fontSize: 11, opacity: 0.65 }}>46 sitemap URLs • 0 orphans</div></div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 14 }}>
            <div style={card}>
              <h2 style={{ margin: '0 0 12px', color: '#D4AF37', fontSize: 16 }}>Top Scent Families</h2>
              <div style={{ display: 'grid', gap: 8 }}>
                {topFamilies.map(([fam, count]) => (
                  <div key={fam}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                      <span>{fam}</span><strong>{count}</strong>
                    </div>
                    <div style={{ height: 6, borderRadius: 99, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${Math.min(100, count * 28)}%`, background: '#D4AF37' }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={card}>
              <h2 style={{ margin: '0 0 12px', color: '#D4AF37', fontSize: 16 }}>Live Platform Pulse (Last Verified)</h2>
              <div style={{ display: 'grid', gap: 8, fontSize: 13, lineHeight: 1.5 }}>
                <div><strong>GSC (28d):</strong> 6 clicks • 107 impressions • 5.6% CTR • Pos 8.3</div>
                <div><strong>Merchant (5949023410):</strong> 27/27 uploaded • Free listings Active • 0 issues</div>
                <div><strong>Cloudflare:</strong> Always Use HTTPS ON • wp-config 403 • Image/Static edge HIT</div>
                <div><strong>PageSpeed (31 Dec):</strong> Desktop 94 • Mobile 75 (images compressed -2.9MB after)</div>
              </div>
            </div>
          </div>

          <div style={card}>
            <h2 style={{ margin: '0 0 12px', color: '#D4AF37', fontSize: 16 }}>Smart Action Queue (Owner Priorities)</h2>
            <div style={{ display: 'grid', gap: 8, fontSize: 13 }}>
              <div style={{ padding: 10, borderRadius: 10, background: 'rgba(0,0,0,0.35)' }}><strong>2027-01-03:</strong> Recheck Google Merchant Center (5949023410) approval for all 27 Free listings.</div>
              <div style={{ padding: 10, borderRadius: 10, background: 'rgba(0,0,0,0.35)' }}><strong>2027-01-07:</strong> Recheck GSC Page Indexing &amp; Search Appearance warnings after latest recrawl.</div>
              <div style={{ padding: 10, borderRadius: 10, background: 'rgba(0,0,0,0.35)' }}><strong>Owner Action:</strong> Manual WhatsApp Business catalogue entry from <code>exports/whatsapp-manual-entry.csv</code> (27 rows).</div>
              <div style={{ padding: 10, borderRadius: 10, background: 'rgba(0,0,0,0.35)' }}><strong>CA Verification:</strong> Confirm HSN 3303 (GST 18%) vs HSN 3301 before ONDC / IndiaMART filing.</div>
            </div>
          </div>
        </div>
      )}

      {tab === 'prices' && (
        <div style={card}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <h2 style={{ margin: 0, color: '#D4AF37', fontSize: 18 }}>Selling Price / MRP Editor</h2>
            <button type="button" style={btn(true)} onClick={copyJson}>{copied ? 'Copied JSON!' : 'Copy Updated JSON'}</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 10 }}>
            {SIGNATURE_FRAGRANCES.map((item) => (
              <div key={item.product.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, padding: 10, borderRadius: 10, background: 'rgba(0,0,0,0.4)' }}>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>{item.product.name}</div>
                  <div style={{ fontSize: 10, opacity: 0.6 }}>{item.variants[0]?.format}</div>
                </div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12 }}>
                  <span>₹</span>
                  <input
                    type="number"
                    value={prices[item.product.id] ?? 0}
                    onChange={(e) => setPrices((p) => ({ ...p, [item.product.id]: Number(e.target.value) || 0 }))}
                    style={{ width: 72, padding: '4px 6px', borderRadius: 6, border: '1px solid rgba(212,175,55,0.4)', background: '#020b08', color: '#fff', fontWeight: 700 }}
                  />
                </label>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'shipping' && (
        <div style={{ ...card, maxWidth: 460 }}>
          <h2 style={{ margin: '0 0 12px', color: '#D4AF37', fontSize: 18 }}>Zones A–E Calculator (Min ₹99)</h2>
          <div style={{ display: 'grid', gap: 10, fontSize: 13 }}>
            <label>
              Zone
              <select value={zoneId} onChange={(e) => setZoneId(e.target.value)} style={{ display: 'block', width: '100%', marginTop: 4, padding: 8, borderRadius: 8, background: '#020b08', color: '#fff', border: '1px solid rgba(212,175,55,0.4)' }}>
                {ZONES.map((z) => <option key={z.id} value={z.id}>{z.label}</option>)}
              </select>
            </label>
            <label>
              Packed / Volumetric Weight (grams)
              <input type="number" min={1} value={weightGrams} onChange={(e) => setWeightGrams(Math.max(1, Number(e.target.value) || 500))} style={{ display: 'block', width: '100%', marginTop: 4, padding: 8, borderRadius: 8, background: '#020b08', color: '#fff', border: '1px solid rgba(212,175,55,0.4)' }} />
            </label>
            <div style={{ padding: 12, borderRadius: 10, background: 'rgba(212,175,55,0.12)', fontSize: 15 }}>
              Shipping Quote: <strong style={{ color: '#D4AF37' }}>₹{shippingCost}</strong> ({zone.days})
            </div>
          </div>
        </div>
      )}

      {tab === 'upload' && (
        <div style={{ ...card, maxWidth: 520 }}>
          <h2 style={{ margin: '0 0 10px', color: '#D4AF37', fontSize: 18 }}>WebP Image Compressor (Max 720px)</h2>
          <input type="file" accept="image/*" onChange={handleImage} />
          {optUrl && optStats && (
            <div style={{ marginTop: 14, fontSize: 13 }}>
              <img src={optUrl} alt="Optimized preview" style={{ width: 160, borderRadius: 10, display: 'block', marginBottom: 8 }} />
              <div>Original: {optStats.origKB} KB → WebP: <strong style={{ color: '#25D366' }}>{optStats.optKB} KB</strong></div>
              <a href={optUrl} download={optStats.name} style={{ display: 'inline-block', marginTop: 8, color: '#D4AF37', fontWeight: 700 }}>Download {optStats.name}</a>
            </div>
          )}
        </div>
      )}
    </main>
  );
}
