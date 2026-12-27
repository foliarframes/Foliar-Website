import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { ARTWORKS } from '../data/catalog';
import {
  applyFinishMultiplier,
  buildWhatsAppOrderUrl,
  computeOrderTotals,
  DELIVERY_ZONES,
  FINISH_OPTIONS,
  formatUgx,
  FREE_KAMPALA_THRESHOLD_UGX,
  type CartItem,
  type DeliveryZoneId,
  type PaymentMethodId,
} from '../utils/pricing';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

const PAYMENT_OPTIONS: { id: PaymentMethodId; label: string; note: string }[] = [
  { id: 'cod', label: 'Pay on Delivery', note: 'Cash or MoMo after you see it on your wall' },
  { id: 'momo', label: 'MTN / Airtel Mobile Money', note: 'Pay via Mobile Money upon confirmation' },
  { id: 'card', label: 'Card Payment', note: 'Visa / Mastercard link sent on WhatsApp' },
];

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [zoneId, setZoneId] = useState<DeliveryZoneId>('zone1');
  const [hangingService, setHangingService] = useState(false);
  const [giftWrap, setGiftWrap] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [locationArea, setLocationArea] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>('cod');
  const [formError, setFormError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const addOns = { hangingService, giftWrap, expressProduction: false };
  const totals = computeOrderTotals(items, zoneId, addOns);
  const remainingForFreeInstall = totals.amountToFreeDeliveryUgx;
  const freeInstallPct = Math.min(100, (totals.subtotalUgx / FREE_KAMPALA_THRESHOLD_UGX) * 100);

  const selectedZone = DELIVERY_ZONES.find((z) => z.id === zoneId) ?? DELIVERY_ZONES[0];

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const cleanName = customerName.trim();
    const cleanPhone = phone.trim();
    const cleanLoc = locationArea.trim();

    if (cleanName.length < 2) {
      setFormError('Please enter your name so our studio can address your order.');
      return;
    }
    if (cleanPhone.length < 9) {
      setFormError('Please enter a valid WhatsApp / phone number (e.g. 0772 000 000).');
      return;
    }
    if (cleanLoc.length < 2) {
      setFormError('Please enter your delivery area or street (e.g. Naalya, Bukoto).');
      return;
    }

    setFormError('');
    const refCode = `FF-${Math.floor(1000 + Math.random() * 9000)}`;
    const snapshot = {
      refCode,
      createdAt: new Date().toISOString(),
      customerName: cleanName,
      phone: cleanPhone,
      locationArea: cleanLoc,
      zoneLabel: selectedZone.name,
      paymentMethod,
      totals,
      items,
    };
    try {
      localStorage.setItem('foliar_last_order', JSON.stringify(snapshot));
    } catch {
      // Ignore storage quota issues
    }
    setSubmittedRef(refCode);
    onClearCart();
  };

  const whatsappUrl = buildWhatsAppOrderUrl({
    items,
    zoneId,
    addOns,
    paymentMethod,
    customerName: customerName.trim() || undefined,
    customerPhone: phone.trim() || undefined,
    customerArea: locationArea.trim() || undefined,
  });

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end bg-[#111111]/45 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col bg-[#FFFFFF] border-l border-[#EAEAEA] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#EAEAEA] px-6 py-4">
              <h2 className="font-display text-2xl text-[#111111]">
                Your Cart{' '}
                <span className="font-mono text-sm tabular-nums text-[#666666]">
                  ({totals.itemCount})
                </span>
              </h2>
              <button
                type="button"
                onClick={() => {
                  setSubmittedRef(null);
                  onClose();
                }}
                aria-label="Close cart"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-[#666666] hover:text-[#111111] hover:bg-black/5 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {submittedRef ? (
              <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
                <CheckCircle2 className="h-12 w-12 text-[#0FA89B] mb-4" aria-hidden="true" />
                <p className="font-mono text-xs tracking-[0.14em] uppercase text-[#666666]">
                  Order Reserved · {submittedRef}
                </p>
                <h3 className="mt-2 font-display text-3xl text-[#111111]">
                  We’ll confirm on WhatsApp shortly.
                </h3>
                <p className="mt-3 text-sm text-[#666666] leading-relaxed">
                  Our rider calls 30 minutes before arrival. You pay only once you see your artwork on your wall.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    onClose();
                  }}
                  className="mt-7 rounded-sm bg-[#111111] px-6 py-3 text-sm font-medium text-white hover:bg-[#2A2A2A] transition-colors cursor-pointer"
                >
                  Continue Browsing
                </button>
              </div>
            ) : items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
                <p className="font-display text-2xl text-[#111111]">Your cart is empty.</p>
                <p className="mt-2 text-sm text-[#666666]">
                  Pick a framed piece from the gallery or upload your own picture in the 3D Room Studio.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 rounded-sm bg-[#111111] px-6 py-2.5 text-xs font-medium text-white cursor-pointer"
                >
                  Browse Gallery
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="text-[#666666]">
                        {remainingForFreeInstall === 0
                          ? 'Free Kampala delivery & installation unlocked'
                          : `${formatUgx(remainingForFreeInstall)} away from free Kampala install`}
                      </span>
                      <span className="font-mono tabular-nums text-[#111111]">
                        {Math.round(freeInstallPct)}%
                      </span>
                    </div>
                    <div className="h-[3px] w-full bg-[#EAEAEA] overflow-hidden">
                      <div
                        className="foliar-spectrum-bar h-full transition-all duration-300"
                        style={{ width: `${freeInstallPct}%` }}
                      />
                    </div>
                  </div>

                  <div className="divide-y divide-[#EAEAEA] border-y border-[#EAEAEA]">
                    {items.map((item) => {
                      const finishName =
                        FINISH_OPTIONS.find((f) => f.id === item.finish)?.name.replace('Foliar ', '') ?? 'Frame';
                      const lineUnitPrice = applyFinishMultiplier(item.unitBasePriceUgx, item.finish);
                      const artMeta = ARTWORKS.find((a) => a.id === item.artworkId);
                      return (
                        <div key={item.key} className="flex gap-4 py-4">
                          <div className="h-20 w-16 shrink-0 overflow-hidden bg-[#F8F8F8] border border-[#EAEAEA]">
                            <img
                              src={item.image}
                              alt={item.title}
                              referrerPolicy="no-referrer"
                              style={
                                artMeta
                                  ? {
                                      objectPosition: artMeta.previewOrigin ?? artMeta.imagePosition,
                                      transformOrigin: artMeta.previewOrigin ?? '50% 50%',
                                      transform: `scale(${artMeta.previewScale ?? 1})`,
                                    }
                                  : undefined
                              }
                              className="h-full w-full object-cover object-center"
                            />
                          </div>
                          <div className="flex flex-1 flex-col justify-between min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <p className="text-sm font-medium text-[#111111] truncate">
                                  {item.title}
                                </p>
                                <p className="text-xs text-[#666666]">
                                  {item.bundleSummary ?? `${item.widthCm} × ${item.heightCm} cm`} · {finishName}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => onRemoveItem(item.key)}
                                aria-label={`Remove ${item.title}`}
                                className="text-[#666666] hover:text-[#111111] p-1 cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <div className="mt-2 flex items-center justify-between gap-3">
                              <div className="inline-flex items-center border border-[#EAEAEA] bg-[#F8F8F8]">
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(item.key, -1)}
                                  aria-label={`Decrease quantity for ${item.title}`}
                                  className="h-7 w-7 flex items-center justify-center text-[#111111] hover:bg-black/5 cursor-pointer"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="w-7 text-center font-mono text-xs tabular-nums text-[#111111]">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(item.key, 1)}
                                  aria-label={`Increase quantity for ${item.title}`}
                                  className="h-7 w-7 flex items-center justify-center text-[#111111] hover:bg-black/5 cursor-pointer"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>

                              <span className="font-mono text-sm tabular-nums text-[#111111]">
                                {formatUgx(lineUnitPrice * item.quantity)}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <form id="checkout-form" onSubmit={handleConfirmOrder} className="space-y-4">
                    <div>
                      <label htmlFor="delivery-zone" className="block text-xs font-medium tracking-[0.1em] uppercase text-[#111111] mb-1.5">
                        Delivery Area
                      </label>
                      <select
                        id="delivery-zone"
                        value={zoneId}
                        onChange={(e) => setZoneId(e.target.value as DeliveryZoneId)}
                        className="w-full rounded-sm border border-[#EAEAEA] bg-[#F8F8F8] px-3 py-2.5 text-xs text-[#111111] focus:border-[#111111] focus:outline-none"
                      >
                        {DELIVERY_ZONES.map((z) => (
                          <option key={z.id} value={z.id}>
                            {z.name} ({z.standardFeeUgx === 0 ? 'Quoted' : formatUgx(z.standardFeeUgx)})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="flex items-center justify-between gap-3 text-xs text-[#111111] cursor-pointer">
                        <span className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={hangingService}
                            onChange={(e) => setHangingService(e.target.checked)}
                            className="accent-[#111111]"
                          />
                          <span>Professional hanging service</span>
                        </span>
                        <span className="font-mono tabular-nums text-[#666666]">
                          {totals.freeDeliveryQualified ? 'Free' : '+15,000'}
                        </span>
                      </label>
                      <label className="flex items-center justify-between gap-3 text-xs text-[#111111] cursor-pointer">
                        <span className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={giftWrap}
                            onChange={(e) => setGiftWrap(e.target.checked)}
                            className="accent-[#111111]"
                          />
                          <span>Gift wrap &amp; message card</span>
                        </span>
                        <span className="font-mono tabular-nums text-[#666666]">+10,000</span>
                      </label>
                    </div>

                    <div>
                      <p className="text-xs font-medium tracking-[0.1em] uppercase text-[#111111] mb-2">
                        Payment Preference
                      </p>
                      <div className="space-y-1.5">
                        {PAYMENT_OPTIONS.map((opt) => {
                          const active = paymentMethod === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setPaymentMethod(opt.id)}
                              className={`w-full flex flex-col items-start rounded-sm border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#111111] bg-[#111111] text-white'
                                  : 'border-[#EAEAEA] bg-[#F8F8F8] text-[#111111] hover:border-[#111111]/40'
                              }`}
                            >
                              <span className="text-xs font-medium">{opt.label}</span>
                              <span className={`text-[11px] ${active ? 'text-white/75' : 'text-[#666666]'}`}>
                                {opt.note}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-3 pt-1">
                      <div>
                        <label htmlFor="checkout-name" className="block text-xs text-[#666666] mb-1">
                          Your name
                        </label>
                        <input
                          id="checkout-name"
                          type="text"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="e.g. Sarah Nakato"
                          className="w-full rounded-sm border border-[#EAEAEA] bg-[#F8F8F8] px-3 py-2.5 text-sm text-[#111111] placeholder:text-[#999999] focus:border-[#111111] focus:outline-none"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="checkout-phone" className="block text-xs text-[#666666] mb-1">
                            WhatsApp number
                          </label>
                          <input
                            id="checkout-phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="0772 000 000"
                            className="w-full rounded-sm border border-[#EAEAEA] bg-[#F8F8F8] px-3 py-2.5 text-sm text-[#111111] placeholder:text-[#999999] focus:border-[#111111] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label htmlFor="checkout-area" className="block text-xs text-[#666666] mb-1">
                            Street / estate
                          </label>
                          <input
                            id="checkout-area"
                            type="text"
                            value={locationArea}
                            onChange={(e) => setLocationArea(e.target.value)}
                            placeholder="Naalya Estate"
                            className="w-full rounded-sm border border-[#EAEAEA] bg-[#F8F8F8] px-3 py-2.5 text-sm text-[#111111] placeholder:text-[#999999] focus:border-[#111111] focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    {formError && (
                      <p role="alert" className="text-xs font-medium text-[#C8185F]">
                        {formError}
                      </p>
                    )}
                  </form>
                </div>

                <div className="border-t border-[#EAEAEA] bg-[#F8F8F8] px-6 py-4 space-y-3">
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between text-[#666666]">
                      <span>Subtotal</span>
                      <span className="font-mono tabular-nums text-[#111111]">{formatUgx(totals.subtotalUgx)}</span>
                    </div>
                    <div className="flex justify-between text-[#666666]">
                      <span>Delivery ({selectedZone.name})</span>
                      <span className="font-mono tabular-nums text-[#111111]">
                        {totals.deliveryQuoted
                          ? 'Quoted'
                          : totals.deliveryFeeUgx === 0
                            ? 'Free'
                            : formatUgx(totals.deliveryFeeUgx)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm font-medium text-[#111111] pt-2 border-t border-[#EAEAEA]">
                      <span>Total</span>
                      <span className="font-mono text-base tabular-nums">{formatUgx(totals.totalUgx)}</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#111111] px-5 py-3 text-sm font-medium text-white hover:bg-[#2A2A2A] transition-colors"
                    >
                      <span>Order on WhatsApp</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <button
                      type="submit"
                      form="checkout-form"
                      className="inline-flex w-full items-center justify-center rounded-sm border border-[#111111]/25 bg-[#FFFFFF] px-5 py-2.5 text-xs font-medium text-[#111111] hover:border-[#111111] transition-colors cursor-pointer"
                    >
                      Reserve for Pay on Delivery
                    </button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
