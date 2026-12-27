import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyFinishMultiplier,
  buildWhatsAppOrderUrl,
  computeOrderTotals,
  estimateBasePriceUgx,
  normalizeDimensions,
  type CartItem,
} from './pricing';

test('exact official price lookup matches portrait/landscape and square sheets', () => {
  assert.equal(estimateBasePriceUgx(40, 60).basePriceUgx, 65_000);
  assert.equal(estimateBasePriceUgx(60, 40).basePriceUgx, 65_000);
  assert.equal(estimateBasePriceUgx(80, 80).basePriceUgx, 180_000);
  assert.equal(estimateBasePriceUgx(80, 120).basePriceUgx, 220_000);
  assert.equal(estimateBasePriceUgx(180, 120).basePriceUgx, 1_000_000);
  assert.equal(estimateBasePriceUgx(120, 180).basePriceUgx, 1_000_000);
  assert.equal(estimateBasePriceUgx(300, 180).basePriceUgx, 2_000_000);
});

test('normalizeDimensions clamps height edge to 180cm max', () => {
  const res = normalizeDimensions(240, 220);
  assert.equal(res.widthCm, 240);
  assert.equal(res.heightCm, 180);
  const rotated = normalizeDimensions(220, 240);
  assert.equal(rotated.widthCm, 180);
  assert.equal(rotated.heightCm, 240);
});

test('custom interpolation produces monotonic prices between anchors', () => {
  const small = estimateBasePriceUgx(45, 65);
  const mid = estimateBasePriceUgx(75, 105);
  const large = estimateBasePriceUgx(160, 110);
  assert.equal(small.isExactOfficial, false);
  assert.ok(small.basePriceUgx >= 65_000 && small.basePriceUgx <= 100_000);
  assert.ok(mid.basePriceUgx > small.basePriceUgx);
  assert.ok(large.basePriceUgx >= 700_000 && large.includesFreeInstall);
});

test('finish multipliers match Growth Plan rules', () => {
  assert.equal(applyFinishMultiplier(180_000, 'frame'), 180_000);
  assert.equal(applyFinishMultiplier(180_000, 'gallery'), 225_000);
  assert.equal(applyFinishMultiplier(180_000, 'rolled'), 126_000);
});

test('computeOrderTotals applies free Kampala delivery and hanging service at 500k', () => {
  const smallItem: CartItem = {
    key: 'a',
    artworkId: 'match-flame',
    title: 'Afterglow Match',
    collection: 'Foliar Heat',
    image: '/test.jpg',
    widthCm: 80,
    heightCm: 80,
    finish: 'frame',
    quantity: 1,
    unitBasePriceUgx: 180_000,
  };
  const smallTotals = computeOrderTotals([smallItem], 'zone1', {
    hangingService: true,
    giftWrap: true,
    expressProduction: false,
  });
  assert.equal(smallTotals.freeDeliveryQualified, false);
  assert.equal(smallTotals.deliveryFeeUgx, 10_000);
  assert.equal(smallTotals.hangingFeeUgx, 15_000);
  assert.equal(smallTotals.giftWrapFeeUgx, 10_000);
  assert.equal(smallTotals.totalUgx, 215_000);

  const largeItem: CartItem = { ...smallItem, quantity: 3 }; // 540,000
  const largeTotals = computeOrderTotals([largeItem], 'zone2', {
    hangingService: true,
    giftWrap: false,
    expressProduction: true,
  });
  assert.equal(largeTotals.freeDeliveryQualified, true);
  assert.equal(largeTotals.deliveryFeeUgx, 0);
  assert.equal(largeTotals.hangingFeeUgx, 0);
  assert.equal(largeTotals.expressFeeUgx, 108_000);
  assert.equal(largeTotals.totalUgx, 648_000);
});

test('buildWhatsAppOrderUrl encodes order details cleanly', () => {
  const item: CartItem = {
    key: 'k',
    artworkId: 'liquid-chrome',
    title: 'Liquid Chrome',
    collection: 'Foliar Faces',
    image: '/test.jpg',
    widthCm: 80,
    heightCm: 120,
    finish: 'gallery',
    quantity: 1,
    unitBasePriceUgx: 220_000,
  };
  const url = buildWhatsAppOrderUrl({
    items: [item],
    zoneId: 'zone1',
    addOns: { hangingService: false, giftWrap: false, expressProduction: false },
    paymentMethod: 'cod',
    customerName: 'Amina',
    orderRef: 'FF-1042',
  });
  assert.ok(url.startsWith('https://wa.me/'));
  const decoded = decodeURIComponent(url);
  assert.ok(decoded.includes('Liquid Chrome'));
  assert.ok(decoded.includes('80 × 120 cm'));
  assert.ok(decoded.includes('Foliar Gallery'));
  assert.ok(decoded.includes('Pay on Delivery'));
  assert.ok(decoded.includes('FF-1042'));
});
