export interface ShippingZone {
  id: 'A' | 'B' | 'C' | 'D' | 'E';
  label: string;
  coverage: string;
  baseInrUpTo500g: number;
  additionalPer500gInr: number;
  transitBusinessDays: string;
  finalConfirmedOnWhatsApp?: boolean;
}

export const SHIPPING = {
  minimumChargeInr: 99,
  isFlatRate: false,
  handlingDaysMin: 1,
  handlingDaysMax: 2,
  weightRule: 'Packed weight vs. volumetric weight (whichever is higher) determines the 500g slab.',
  codEnabled: false,
  freeShippingEnabled: false,
  freeShippingThresholdInr: null as number | null,
  courierPartner: null as string | null,
  chargeRule:
    'Shipping starts at ₹99 minimum (not a flat rate). Handling/dispatch takes 1–2 business days. Zone rates apply by higher of packed or volumetric weight.',
  zones: [
    {
      id: 'A',
      label: 'Zone A — Ahmedabad Local',
      coverage: 'PIN 380xxx',
      baseInrUpTo500g: 99,
      additionalPer500gInr: 40,
      transitBusinessDays: '1–2 business days',
    },
    {
      id: 'B',
      label: 'Zone B — Rest of Gujarat',
      coverage: 'Gujarat (non-380xxx)',
      baseInrUpTo500g: 119,
      additionalPer500gInr: 50,
      transitBusinessDays: '2–4 business days',
    },
    {
      id: 'C',
      label: 'Zone C — West & Central India',
      coverage: 'Maharashtra, Rajasthan, Madhya Pradesh, Goa, Daman & Diu, Dadra & Nagar Haveli',
      baseInrUpTo500g: 139,
      additionalPer500gInr: 60,
      transitBusinessDays: '3–5 business days',
    },
    {
      id: 'D',
      label: 'Zone D — Rest of India',
      coverage: 'All other standard Indian PIN codes',
      baseInrUpTo500g: 159,
      additionalPer500gInr: 70,
      transitBusinessDays: '4–7 business days',
    },
    {
      id: 'E',
      label: 'Zone E — North-East & Remote/ODA',
      coverage: 'North-East states, J&K, Ladakh, Andaman & Nicobar, Lakshadweep, remote/ODA',
      baseInrUpTo500g: 199,
      additionalPer500gInr: 90,
      transitBusinessDays: '6–10 business days',
      finalConfirmedOnWhatsApp: true,
    },
  ] as ShippingZone[],
} as const;
