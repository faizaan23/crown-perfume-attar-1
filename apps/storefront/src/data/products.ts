import { SIGNATURE_FRAGRANCES } from '@crown/commerce-domain';

export const LEGACY_SLUG_REDIRECTS = [
  { source: '/products/gucci-guilty-attar-10ml', destination: '/products/guilty-attar-10ml', permanent: true },
  { source: '/products/aventis-imperial-perfume-50ml', destination: '/products/ca-5-perfume-50ml', permanent: true },
  { source: '/products/crown-sovereign-1m-perfume-50ml', destination: '/products/millionnaire-perfume-50ml', permanent: true },
  { source: '/products/keswa-attar-10ml', destination: '/products/kiswah-attar-10ml', permanent: true },
] as const;

export const LEGACY_SLUGS_BY_ID: Record<string, string[]> = {
  prod_gucci_guilty_attar: ['gucci-guilty-attar-10ml'],
  prod_aventis_imperial: ['aventis-imperial-perfume-50ml'],
  prod_crown_sovereign_1m: ['crown-sovereign-1m-perfume-50ml'],
  prod_keswa: ['keswa-attar-10ml'],
};

const SIZE_BLOCKED_IDS = new Set<string>([]);
const NAME_RISK_IDS = new Set<string>([]);

export const PRODUCT_REGISTRY = SIGNATURE_FRAGRANCES.map((item) => {
  const { product, variants } = item;
  const v = variants[0];
  const priceInr = Math.round((v?.priceInPaise ?? 0) / 100);
  const isSizeBlocked = SIZE_BLOCKED_IDS.has(product.id);
  const isNameRisk = NAME_RISK_IDS.has(product.id);

  return {
    sku: product.id,
    slug: product.slug,
    legacySlugs: LEGACY_SLUGS_BY_ID[product.id] ?? [],
    name: product.name,
    arabicName: product.arabicName,
    genericName: product.category === 'perfume_50ml' ? 'Spray Perfume' : product.category === 'attar_10ml' ? 'Alcohol-Free Attar' : 'Fragrance Combo',
    category: product.category,
    format: v?.format ?? '',
    netQuantityValue: isSizeBlocked ? null : product.category === 'perfume_50ml' ? 50 : product.category === 'attar_10ml' ? 10 : null,
    netQuantityUnit: isSizeBlocked ? null : product.category === 'combo_offer' ? null : 'ml',
    alcoholFree: product.category === 'attar_10ml',
    notes: product.notes,
    scentFamily: product.olfactoryFamily,
    sellingPriceInr: priceInr,
    mrpInr: priceInr,
    unitSalePrice: null as string | null,
    currency: 'INR',
    hsnCode: '3303',
    gstRate: 18,
    brand: 'Crown Perfume & Attar',
    manufacturer: 'Crown Perfume',
    packer: 'Crown Perfume',
    countryOfOrigin: 'India',
    gtin: null as string | null,
    mpn: null as string | null,
    identifierExists: false,
    availability: 'enquiry-only',
    images: [product.imageUrl],
    imageAlt: isNameRisk ? '50ml spray perfume bottle by Crown Perfume & Attar' : `${product.name} by Crown Perfume & Attar`,
    packedWeightGrams: product.category === 'attar_10ml' ? 150 : product.category === 'perfume_50ml' ? 350 : 550,
    estimatedPackedWeightKg: product.category === 'attar_10ml' ? 0.15 : product.category === 'perfume_50ml' ? 0.35 : 0.55,
    dimensionsCm: product.category === 'attar_10ml'
      ? { l: 10, w: 6, h: 6 }
      : product.category === 'perfume_50ml'
        ? { l: 14, w: 8, h: 8 }
        : { l: 18, w: 12, h: 10 },
    fancyBottleEligible: product.category !== 'combo_offer',
    fancyBottleExtraInr: product.category !== 'combo_offer' ? 50 : 0,
    comboEligible: product.category === 'attar_10ml' && priceInr <= 350,
    claimIds: [
      ...(product.category === 'attar_10ml' ? ['alcohol_free_attar'] : []),
      ...(isNameRisk ? ['srk_name_risk'] : []),
      ...(isSizeBlocked ? ['mukhalat_rawdha_size'] : []),
    ],
    dataStatus: isSizeBlocked ? 'blocked-size-confirmation' : isNameRisk ? 'owner-approval-required' : 'verified-baseline',
    feedReady: !isSizeBlocked && !isNameRisk,
  };
});
