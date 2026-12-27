export type FinishId = 'frame' | 'gallery' | 'rolled';

export type DeliveryZoneId = 'zone1' | 'zone2' | 'zone3';

export type PaymentMethodId = 'cod' | 'momo' | 'card';

export interface SizeOption {
  id: string;
  label: string;
  widthCm: number;
  heightCm: number;
  basePriceUgx: number;
  tier: 'Mini' | 'Classic' | 'Standard' | 'Statement' | 'Grand' | 'Extra-Wide';
  category: 'portrait-landscape' | 'square' | 'large';
  freeInstall: boolean;
}

export interface FinishOption {
  id: FinishId;
  name: string;
  summary: string;
  multiplier: number;
  badgeText: string;
}

export interface DeliveryZone {
  id: DeliveryZoneId;
  name: string;
  areas: string;
  standardFeeUgx: number;
  freeThresholdUgx: number | null;
  note: string;
}

export interface CartItem {
  key: string;
  artworkId: string;
  title: string;
  collection: string;
  image: string;
  imagePosition?: string;
  widthCm: number;
  heightCm: number;
  finish: FinishId;
  quantity: number;
  unitBasePriceUgx: number;
  isCustomSize?: boolean;
  isBundle?: boolean;
  bundleSummary?: string;
}

export interface OrderAddOns {
  hangingService: boolean;
  giftWrap: boolean;
  expressProduction: boolean;
}

export const FREE_KAMPALA_THRESHOLD_UGX = 500_000;
export const HANGING_SERVICE_FEE_UGX = 15_000;
export const GIFT_WRAP_FEE_UGX = 10_000;
export const EXPRESS_MULTIPLIER = 0.2;
export const MAX_HEIGHT_CM = 180;
export const MAX_WIDTH_CM = 300;
export const MIN_SIDE_CM = 30;
export const LARGE_COMMITMENT_FEE_THRESHOLD_UGX = 220_000;
export const WHATSAPP_NUMBER_PLACEHOLDER = '256700000000';

export const FINISH_OPTIONS: FinishOption[] = [
  {
    id: 'frame',
    name: 'Foliar Frame',
    summary: 'Canvas stretched and framed in solid wood, hanging kit included.',
    multiplier: 1,
    badgeText: 'Standard',
  },
  {
    id: 'gallery',
    name: 'Foliar Gallery',
    summary: 'Hardwood float frame, protective matte varnish, numbered certificate.',
    multiplier: 1.25,
    badgeText: '+25%',
  },
  {
    id: 'rolled',
    name: 'Foliar Rolled',
    summary: 'Canvas only, rolled in a protective tube for shipping or DIY framing.',
    multiplier: 0.7,
    badgeText: '−30%',
  },
];

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 'zone1',
    name: 'Kampala Inner',
    areas: 'Naalya, Ntinda, Kira, Najjera',
    standardFeeUgx: 10_000,
    freeThresholdUgx: FREE_KAMPALA_THRESHOLD_UGX,
    note: 'Free delivery & installation at UGX 500,000+',
  },
  {
    id: 'zone2',
    name: 'Kampala Central & Hills',
    areas: 'Kololo, Nakasero, CBD, Bugolobi, Muyenga, Bukoto',
    standardFeeUgx: 15_000,
    freeThresholdUgx: FREE_KAMPALA_THRESHOLD_UGX,
    note: 'Free delivery & installation at UGX 500,000+',
  },
  {
    id: 'zone3',
    name: 'Greater Kampala & Upcountry',
    areas: 'Entebbe, Mukono, Wakiso & nationwide courier',
    standardFeeUgx: 0,
    freeThresholdUgx: null,
    note: 'Courier fee confirmed on WhatsApp (rolled option available)',
  },
];

// Official price sheet from Foliar PRICES & LARGE sheets (same price portrait or landscape)
export const OFFICIAL_SIZES: SizeOption[] = [
  // Portrait / Landscape
  { id: '30x40', label: '30 × 40 cm', widthCm: 30, heightCm: 40, basePriceUgx: 40_000, tier: 'Mini', category: 'portrait-landscape', freeInstall: false },
  { id: '40x60', label: '40 × 60 cm', widthCm: 40, heightCm: 60, basePriceUgx: 65_000, tier: 'Mini', category: 'portrait-landscape', freeInstall: false },
  { id: '50x70', label: '50 × 70 cm', widthCm: 50, heightCm: 70, basePriceUgx: 82_000, tier: 'Classic', category: 'portrait-landscape', freeInstall: false },
  { id: '60x75', label: '60 × 75 cm', widthCm: 60, heightCm: 75, basePriceUgx: 92_000, tier: 'Classic', category: 'portrait-landscape', freeInstall: false },
  { id: '60x80', label: '60 × 80 cm', widthCm: 60, heightCm: 80, basePriceUgx: 100_000, tier: 'Classic', category: 'portrait-landscape', freeInstall: false },
  { id: '60x90', label: '60 × 90 cm', widthCm: 60, heightCm: 90, basePriceUgx: 120_000, tier: 'Standard', category: 'portrait-landscape', freeInstall: false },
  { id: '60x120', label: '60 × 120 cm', widthCm: 60, heightCm: 120, basePriceUgx: 150_000, tier: 'Standard', category: 'portrait-landscape', freeInstall: false },
  { id: '70x100', label: '70 × 100 cm', widthCm: 70, heightCm: 100, basePriceUgx: 150_000, tier: 'Standard', category: 'portrait-landscape', freeInstall: false },
  { id: '80x100', label: '80 × 100 cm', widthCm: 80, heightCm: 100, basePriceUgx: 180_000, tier: 'Statement', category: 'portrait-landscape', freeInstall: false },
  { id: '80x120', label: '80 × 120 cm', widthCm: 80, heightCm: 120, basePriceUgx: 220_000, tier: 'Statement', category: 'portrait-landscape', freeInstall: false },
  { id: '90x120', label: '90 × 120 cm', widthCm: 90, heightCm: 120, basePriceUgx: 240_000, tier: 'Statement', category: 'portrait-landscape', freeInstall: false },
  { id: '100x120', label: '100 × 120 cm', widthCm: 100, heightCm: 120, basePriceUgx: 260_000, tier: 'Statement', category: 'portrait-landscape', freeInstall: false },
  // Square
  { id: '30x30', label: '30 × 30 cm', widthCm: 30, heightCm: 30, basePriceUgx: 35_000, tier: 'Mini', category: 'square', freeInstall: false },
  { id: '40x40', label: '40 × 40 cm', widthCm: 40, heightCm: 40, basePriceUgx: 60_000, tier: 'Mini', category: 'square', freeInstall: false },
  { id: '50x50', label: '50 × 50 cm', widthCm: 50, heightCm: 50, basePriceUgx: 70_000, tier: 'Mini', category: 'square', freeInstall: false },
  { id: '60x60', label: '60 × 60 cm', widthCm: 60, heightCm: 60, basePriceUgx: 85_000, tier: 'Classic', category: 'square', freeInstall: false },
  { id: '80x80', label: '80 × 80 cm', widthCm: 80, heightCm: 80, basePriceUgx: 180_000, tier: 'Standard', category: 'square', freeInstall: false },
  { id: '100x100', label: '100 × 100 cm', widthCm: 100, heightCm: 100, basePriceUgx: 250_000, tier: 'Statement', category: 'square', freeInstall: false },
  { id: '120x120', label: '120 × 120 cm', widthCm: 120, heightCm: 120, basePriceUgx: 300_000, tier: 'Grand', category: 'square', freeInstall: false },
  // Large & Extra-Wide (Free delivery & installation included within Kampala)
  { id: '150x100', label: '150 × 100 cm', widthCm: 150, heightCm: 100, basePriceUgx: 700_000, tier: 'Grand', category: 'large', freeInstall: true },
  { id: '180x110', label: '180 × 110 cm', widthCm: 180, heightCm: 110, basePriceUgx: 900_000, tier: 'Grand', category: 'large', freeInstall: true },
  { id: '180x120', label: '180 × 120 cm', widthCm: 180, heightCm: 120, basePriceUgx: 1_000_000, tier: 'Grand', category: 'large', freeInstall: true },
  { id: '150x150', label: '150 × 150 cm', widthCm: 150, heightCm: 150, basePriceUgx: 1_000_000, tier: 'Grand', category: 'large', freeInstall: true },
  { id: '200x120', label: '200 × 120 cm', widthCm: 200, heightCm: 120, basePriceUgx: 1_100_000, tier: 'Grand', category: 'large', freeInstall: true },
  { id: '180x150', label: '180 × 150 cm', widthCm: 180, heightCm: 150, basePriceUgx: 1_200_000, tier: 'Grand', category: 'large', freeInstall: true },
  { id: '200x150', label: '200 × 150 cm', widthCm: 200, heightCm: 150, basePriceUgx: 1_300_000, tier: 'Grand', category: 'large', freeInstall: true },
  { id: '240x120', label: '240 × 120 cm', widthCm: 240, heightCm: 120, basePriceUgx: 1_300_000, tier: 'Extra-Wide', category: 'large', freeInstall: true },
  { id: '180x180', label: '180 × 180 cm', widthCm: 180, heightCm: 180, basePriceUgx: 1_400_000, tier: 'Extra-Wide', category: 'large', freeInstall: true },
  { id: '240x150', label: '240 × 150 cm', widthCm: 240, heightCm: 150, basePriceUgx: 1_500_000, tier: 'Extra-Wide', category: 'large', freeInstall: true },
  { id: '300x120', label: '300 × 120 cm', widthCm: 300, heightCm: 120, basePriceUgx: 1_500_000, tier: 'Extra-Wide', category: 'large', freeInstall: true },
  { id: '240x180', label: '240 × 180 cm', widthCm: 240, heightCm: 180, basePriceUgx: 1_700_000, tier: 'Extra-Wide', category: 'large', freeInstall: true },
  { id: '300x150', label: '300 × 150 cm', widthCm: 300, heightCm: 150, basePriceUgx: 1_800_000, tier: 'Extra-Wide', category: 'large', freeInstall: true },
  { id: '300x180', label: '300 × 180 cm', widthCm: 300, heightCm: 180, basePriceUgx: 2_000_000, tier: 'Extra-Wide', category: 'large', freeInstall: true },
];

export function formatUgx(amount: number): string {
  return `UGX ${Math.round(amount).toLocaleString('en-US')}`;
}

export function normalizeDimensions(widthCm: number, heightCm: number): {
  widthCm: number;
  heightCm: number;
  shortSide: number;
  longSide: number;
} {
  const clampedW = Math.max(MIN_SIDE_CM, Math.min(MAX_WIDTH_CM, Math.round(widthCm)));
  const clampedH = Math.max(MIN_SIDE_CM, Math.min(MAX_WIDTH_CM, Math.round(heightCm)));
  const shortSide = Math.min(clampedW, clampedH);
  const longSide = Math.max(clampedW, clampedH);
  // Official rule: maximum height/short edge is 180 cm
  const validShort = Math.min(shortSide, MAX_HEIGHT_CM);
  if (clampedW >= clampedH) {
    return { widthCm: longSide, heightCm: validShort, shortSide: validShort, longSide };
  }
  return { widthCm: validShort, heightCm: longSide, shortSide: validShort, longSide };
}

export function findExactOfficialSize(widthCm: number, heightCm: number): SizeOption | undefined {
  const shortSide = Math.min(widthCm, heightCm);
  const longSide = Math.max(widthCm, heightCm);
  return OFFICIAL_SIZES.find((s) => {
    const sShort = Math.min(s.widthCm, s.heightCm);
    const sLong = Math.max(s.widthCm, s.heightCm);
    return sShort === shortSide && sLong === longSide;
  });
}

// Monotonic area-sorted anchor list for interpolating custom sizes cleanly
const AREA_ANCHORS = [...OFFICIAL_SIZES]
  .map((s) => ({ area: s.widthCm * s.heightCm, price: s.basePriceUgx }))
  .sort((a, b) => a.area - b.area || a.price - b.price);

export function estimateBasePriceUgx(widthCm: number, heightCm: number): {
  basePriceUgx: number;
  isExactOfficial: boolean;
  matchedSize?: SizeOption;
  tier: SizeOption['tier'];
  includesFreeInstall: boolean;
} {
  const norm = normalizeDimensions(widthCm, heightCm);
  const exact = findExactOfficialSize(norm.widthCm, norm.heightCm);
  if (exact) {
    return {
      basePriceUgx: exact.basePriceUgx,
      isExactOfficial: true,
      matchedSize: exact,
      tier: exact.tier,
      includesFreeInstall: exact.basePriceUgx >= FREE_KAMPALA_THRESHOLD_UGX,
    };
  }

  const area = norm.widthCm * norm.heightCm;
  // Use upper envelope at each area band so price stays realistic and monotonic
  const lower = [...AREA_ANCHORS].reverse().find((a) => a.area <= area) ?? AREA_ANCHORS[0];
  const upper = AREA_ANCHORS.find((a) => a.area >= area) ?? AREA_ANCHORS[AREA_ANCHORS.length - 1];

  let rawPrice: number;
  if (lower.area === upper.area) {
    rawPrice = Math.max(lower.price, upper.price);
  } else {
    const t = (area - lower.area) / (upper.area - lower.area);
    rawPrice = lower.price + t * (upper.price - lower.price);
  }

  const rounded = Math.max(35_000, Math.round(rawPrice / 5_000) * 5_000);
  const tier: SizeOption['tier'] =
    rounded < 75_000
      ? 'Mini'
      : rounded < 115_000
        ? 'Classic'
        : rounded < 180_000
          ? 'Standard'
          : rounded < 300_000
            ? 'Statement'
            : rounded < 1_350_000
              ? 'Grand'
              : 'Extra-Wide';

  return {
    basePriceUgx: rounded,
    isExactOfficial: false,
    tier,
    includesFreeInstall: rounded >= FREE_KAMPALA_THRESHOLD_UGX,
  };
}

export function applyFinishMultiplier(basePriceUgx: number, finish: FinishId): number {
  const opt = FINISH_OPTIONS.find((f) => f.id === finish) ?? FINISH_OPTIONS[0];
  return Math.round((basePriceUgx * opt.multiplier) / 1_000) * 1_000;
}

export function getFinishName(finish: FinishId): string {
  return (FINISH_OPTIONS.find((f) => f.id === finish) ?? FINISH_OPTIONS[0]).name;
}

export function computeOrderTotals(
  items: CartItem[],
  zoneId: DeliveryZoneId,
  addOns: OrderAddOns
): {
  subtotalUgx: number;
  hangingFeeUgx: number;
  giftWrapFeeUgx: number;
  expressFeeUgx: number;
  deliveryFeeUgx: number;
  deliveryQuoted: boolean;
  freeDeliveryQualified: boolean;
  amountToFreeDeliveryUgx: number;
  totalUgx: number;
  requiresLargeCommitmentNote: boolean;
  itemCount: number;
} {
  const subtotalUgx = items.reduce(
    (sum, item) => sum + applyFinishMultiplier(item.unitBasePriceUgx, item.finish) * item.quantity,
    0
  );
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const freeDeliveryQualified = subtotalUgx >= FREE_KAMPALA_THRESHOLD_UGX;
  const amountToFreeDeliveryUgx = Math.max(0, FREE_KAMPALA_THRESHOLD_UGX - subtotalUgx);

  const zone = DELIVERY_ZONES.find((z) => z.id === zoneId) ?? DELIVERY_ZONES[0];
  const deliveryQuoted = zoneId === 'zone3';
  const deliveryFeeUgx =
    items.length === 0 || deliveryQuoted || freeDeliveryQualified ? 0 : zone.standardFeeUgx;

  // Hanging service is included free on Kampala orders UGX 500,000+
  const hangingFeeUgx =
    items.length > 0 && addOns.hangingService && !freeDeliveryQualified
      ? HANGING_SERVICE_FEE_UGX
      : 0;
  const giftWrapFeeUgx = items.length > 0 && addOns.giftWrap ? GIFT_WRAP_FEE_UGX : 0;
  const expressFeeUgx =
    items.length > 0 && addOns.expressProduction
      ? Math.round((subtotalUgx * EXPRESS_MULTIPLIER) / 1_000) * 1_000
      : 0;

  const totalUgx = subtotalUgx + hangingFeeUgx + giftWrapFeeUgx + expressFeeUgx + deliveryFeeUgx;
  const requiresLargeCommitmentNote = items.some(
    (item) => applyFinishMultiplier(item.unitBasePriceUgx, item.finish) >= LARGE_COMMITMENT_FEE_THRESHOLD_UGX
  );

  return {
    subtotalUgx,
    hangingFeeUgx,
    giftWrapFeeUgx,
    expressFeeUgx,
    deliveryFeeUgx,
    deliveryQuoted,
    freeDeliveryQualified,
    amountToFreeDeliveryUgx,
    totalUgx,
    requiresLargeCommitmentNote,
    itemCount,
  };
}

export function buildWhatsAppOrderUrl(params: {
  items: CartItem[];
  zoneId: DeliveryZoneId;
  addOns: OrderAddOns;
  paymentMethod: PaymentMethodId;
  customerName?: string;
  customerPhone?: string;
  customerArea?: string;
  orderRef?: string;
}): string {
  const { items, zoneId, addOns, paymentMethod, customerName, customerPhone, customerArea, orderRef } = params;
  const totals = computeOrderTotals(items, zoneId, addOns);
  const zone = DELIVERY_ZONES.find((z) => z.id === zoneId) ?? DELIVERY_ZONES[0];
  const paymentLabels: Record<PaymentMethodId, string> = {
    cod: 'Pay on Delivery (Cash or Mobile Money after seeing it)',
    momo: 'MTN MoMo / Airtel Money',
    card: 'Card Payment (Visa / Mastercard)',
  };

  const lines: string[] = [
    orderRef ? `Hi Foliar Frames! Order ${orderRef}:` : 'Hi Foliar Frames! I would like to order:',
    '',
  ];

  items.forEach((item, idx) => {
    const unitPrice = applyFinishMultiplier(item.unitBasePriceUgx, item.finish);
    lines.push(
      `${idx + 1}. ${item.title} (${item.widthCm} × ${item.heightCm} cm, ${getFinishName(item.finish)}) × ${item.quantity} — ${formatUgx(unitPrice * item.quantity)}`
    );
  });

  lines.push('');
  const activeAddOns: string[] = [];
  if (addOns.hangingService) {
    activeAddOns.push(totals.freeDeliveryQualified ? 'Hanging Service (Included)' : `Hanging Service (+${formatUgx(HANGING_SERVICE_FEE_UGX)})`);
  }
  if (addOns.giftWrap) activeAddOns.push(`Gift Wrap & Card (+${formatUgx(GIFT_WRAP_FEE_UGX)})`);
  if (addOns.expressProduction) activeAddOns.push(`Express 24–48h (+${formatUgx(totals.expressFeeUgx)})`);
  if (activeAddOns.length > 0) lines.push(`Add-ons: ${activeAddOns.join(', ')}`);

  lines.push(
    `Delivery: ${zone.name} (${totals.deliveryQuoted ? 'Courier to be quoted' : totals.deliveryFeeUgx === 0 ? 'FREE' : formatUgx(totals.deliveryFeeUgx)})`
  );
  lines.push(`Payment: ${paymentLabels[paymentMethod]}`);
  lines.push(`Estimated Total: ${formatUgx(totals.totalUgx)}${totals.deliveryQuoted ? ' + courier' : ''}`);

  if (customerName || customerArea || customerPhone) {
    lines.push('');
    if (customerName) lines.push(`Name: ${customerName}`);
    if (customerPhone) lines.push(`Phone: ${customerPhone}`);
    if (customerArea) lines.push(`Location: ${customerArea}`);
  }

  return `https://wa.me/${WHATSAPP_NUMBER_PLACEHOLDER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildWhatsAppMockupUrl(params: {
  widthCm: number;
  heightCm: number;
  finish: FinishId;
  estimatedPriceUgx: number;
  artworkTitle?: string;
}): string {
  const { widthCm, heightCm, finish, estimatedPriceUgx, artworkTitle } = params;
  const text = [
    'Hi Foliar Frames! WALL — I would like a free wall mockup.',
    artworkTitle ? `Piece: ${artworkTitle}` : 'Piece: Custom / from your collection',
    `Size: ${widthCm} × ${heightCm} cm`,
    `Finish: ${getFinishName(finish)}`,
    `Estimated price: ${formatUgx(estimatedPriceUgx)}`,
    'I will send a photo of my wall next.',
  ].join('\n');
  return `https://wa.me/${WHATSAPP_NUMBER_PLACEHOLDER}?text=${encodeURIComponent(text)}`;
}
