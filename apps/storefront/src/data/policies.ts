/**
 * Centralized Shipping, Returns, Seller & Legal Configuration.
 *
 * IMPORTANT: Do NOT invent missing seller registrations, fixed shipping fees,
 * courier names, or street addresses. Unresolved fields remain explicitly
 * flagged for owner review before final legal publication.
 */

export const SHIPPING_POLICY_CONFIG = {
  notice:
    'Shipping charges and delivery estimates will be confirmed by Crown before your purchase is accepted.',
  calculationMethod: 'Starts at ₹99 minimum (not a flat rate). Exact charge confirmed on WhatsApp by destination and parcel weight.',
  supportedRegions: 'India (exact PIN code serviceability confirmed on WhatsApp prior to acceptance).',
  courierInfo: 'Owner-selected courier partner (to be supplied by owner).',
  shippingCharges: 'Starts at ₹99 minimum (not a flat rate). Exact shipping charge is confirmed on WhatsApp before purchase acceptance. No hidden charges.',
  dispatchEstimate: 'Confirmed on WhatsApp once availability is verified.',
  deliveryEstimate: 'Estimated separately from dispatch time before order acceptance.',
  returnShippingResponsibility:
    'Reviewed per case by the owner based on the issue category (damaged/defective/incorrect item vs. change of mind).',
  freeShippingEligibility: null as string | null, // Never invent a threshold
} as const;

export const RETURNS_POLICY_CONFIG = {
  contactWindowHours: 48,
  acknowledgementTargetHours: 48,
  resolutionTargetText: 'Within 1 month (statutory target period).',
  unboxingSteps: [
    'Record an unboxing video, preferably continuously from the sealed parcel to inspection.',
    'Capture the shipping label and outer packaging clearly.',
    'Photograph the damaged bottle, leakage, broken components, and inner/outer packaging.',
    'Contact Crown promptly, preferably within 48 hours of delivery.',
    'Retain the original packaging until the investigation is completed.',
  ],
  evidenceRequested: [
    'Customer contact details',
    'Purchase reference or WhatsApp confirmation',
    'Product name and variant',
    'Delivery date',
    'Batch information, where available',
    'Unboxing video (preferred) and supporting photographs',
  ],
  alternativeEvidenceNote:
    'An unboxing video is preferred evidence for investigation. If unavailable, Crown accepts alternative reasonable evidence. A genuine claim is never automatically denied solely because a video is missing.',
  eligibilityCategories: [
    {
      category: 'Damaged products',
      handling: 'Reviewed with packaging/bottle evidence; eligible for replacement or refund if verified.',
    },
    {
      category: 'Defective products',
      handling: 'Sprayer, cap, or seal defects reviewed by the owner; remedy decided after inspection.',
    },
    {
      category: 'Incorrect products delivered',
      handling: 'Compared against the WhatsApp confirmation summary; corrected at owner direction.',
    },
    {
      category: 'Missing items',
      handling: 'Cross-checked against parcel weight, label, and dispatch confirmation.',
    },
    {
      category: 'Materially misdescribed products',
      handling: 'Reviewed against the agreed product name, size, and format.',
    },
    {
      category: 'Courier damage',
      handling: 'Outer carton and shipping-label evidence used to coordinate courier investigation.',
    },
    {
      category: 'Customer change-of-mind requests',
      handling:
        'Opened or used fragrance products may have hygiene restrictions where legally permissible. These restrictions never exclude statutory consumer remedies.',
    },
  ],
  refundRules: [
    'All refund and replacement requests are reviewed personally by the owner.',
    'No automated system or digital concierge can approve or execute refunds.',
    'Original payment and transaction are verified independently before processing.',
    'No refund is promised before owner approval.',
    'Approved refund method and expected processing timeline are communicated on WhatsApp.',
    'Crown maintains a record of each complaint reference, review, and resolution.',
  ],
} as const;

export const SELLER_DISCLOSURES = {
  legalSellerName: 'Crown Perfume & Attar (Promoted by Saiyed Mohammed Faizan)',
  businessAddress: 'Shahibaug, Ahmedabad, Gujarat, India',
  customerCareEmail: 'Contact via WhatsApp or phone',
  customerCarePhone: '+91 9825140115',
  whatsappUrl: 'https://wa.me/919825140115',
  grievanceOfficerName: 'Owner Desk — Crown Perfume & Attar',
  grievanceOfficerContact: '+91 9825140115 (Instagram: @saiyedfaizan23)',
  websiteUrl: 'https://crownperfumeandattar.com',
  gstinStatus: 'WhatsApp-first enquiry storefront. Final pricing and terms are confirmed directly by Crown.',
  supportNotice:
    'For availability, final pricing, or support, contact Crown Perfume & Attar directly on WhatsApp (+91 9825140115). Shipping starts at ₹99 (not a flat rate).',
} as const;
