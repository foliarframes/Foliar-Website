import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ShoppingBag, SlidersHorizontal, X } from 'lucide-react';
import type { Artwork } from '../data/catalog';
import {
  applyFinishMultiplier,
  buildWhatsAppMockupUrl,
  FINISH_OPTIONS,
  formatUgx,
  OFFICIAL_SIZES,
  type FinishId,
} from '../utils/pricing';

interface ArtworkDetailDrawerProps {
  artwork: Artwork | null;
  onClose: () => void;
  onAddToCart: (artwork: Artwork, sizeId: string, finish: FinishId) => void;
  onOpenEstimator: (artwork: Artwork, sizeId: string) => void;
}

const POPULAR_SIZE_IDS = ['40x60', '60x80', '80x80', '80x120', '100x120', '180x120'];

export function ArtworkDetailDrawer({
  artwork,
  onClose,
  onAddToCart,
  onOpenEstimator,
}: ArtworkDetailDrawerProps) {
  const [sizeId, setSizeId] = useState<string>('80x80');
  const [finish, setFinish] = useState<FinishId>('frame');

  useEffect(() => {
    if (artwork) {
      setSizeId(artwork.defaultSizeId);
      setFinish('frame');
    }
  }, [artwork]);

  useEffect(() => {
    if (!artwork) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [artwork, onClose]);

  const size = OFFICIAL_SIZES.find((s) => s.id === sizeId) ?? OFFICIAL_SIZES[1];
  const priceUgx = applyFinishMultiplier(size.basePriceUgx, finish);

  return (
    <AnimatePresence>
      {artwork && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end bg-[#111111]/45 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={artwork.title}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-lg flex-col bg-[#FFFFFF] border-l border-[#EAEAEA] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#EAEAEA] px-6 py-4">
              <p className="text-xs tracking-[0.12em] uppercase text-[#666666]">
                {artwork.collection}
              </p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close artwork details"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-[#666666] hover:text-[#111111] hover:bg-black/5 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
              <div className="aspect-[4/3] w-full overflow-hidden border-[8px] border-[#111111] bg-[#F8F8F8] shadow-[0_22px_40px_-20px_rgba(17,17,17,0.3)]">
                <img
                  src={artwork.image}
                  alt={artwork.title}
                  referrerPolicy="no-referrer"
                  style={{
                    objectPosition: artwork.previewOrigin ?? artwork.imagePosition,
                    transformOrigin: artwork.previewOrigin ?? '50% 50%',
                    transform: `scale(${artwork.previewScale ?? 1})`,
                  }}
                  className="h-full w-full object-cover"
                />
              </div>

              <div>
                <h2 className="font-display text-3xl text-[#111111]">{artwork.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#666666]">
                  {artwork.description}
                </p>
                <p className="mt-3 text-xs text-[#666666]">
                  Best for: <span className="text-[#111111] font-medium">{artwork.bestFor}</span>
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs font-medium tracking-[0.12em] uppercase text-[#111111]">
                    Choose Size (cm)
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenEstimator(artwork, sizeId)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#666666] hover:text-[#111111] cursor-pointer"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Custom / 3D Room</span>
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {POPULAR_SIZE_IDS.map((sid) => {
                    const s = OFFICIAL_SIZES.find((item) => item.id === sid);
                    if (!s) return null;
                    const active = sid === sizeId;
                    return (
                      <button
                        key={sid}
                        type="button"
                        onClick={() => setSizeId(sid)}
                        className={`py-2.5 px-2 font-mono text-xs tabular-nums rounded-sm border transition-colors cursor-pointer ${
                          active
                            ? 'border-[#111111] bg-[#111111] text-white'
                            : 'border-[#EAEAEA] bg-[#F8F8F8] text-[#111111] hover:border-[#111111]/40'
                        }`}
                      >
                        {s.widthCm} × {s.heightCm}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium tracking-[0.12em] uppercase text-[#111111] mb-2.5">
                  Finish
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {FINISH_OPTIONS.map((opt) => {
                    const active = finish === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setFinish(opt.id)}
                        className={`flex flex-col items-start p-2.5 rounded-sm border text-left transition-colors cursor-pointer ${
                          active
                            ? 'border-[#111111] bg-[#111111] text-white'
                            : 'border-[#EAEAEA] bg-[#F8F8F8] text-[#111111] hover:border-[#111111]/40'
                        }`}
                      >
                        <span className="text-xs font-medium">
                          {opt.name.replace('Foliar ', '')}
                        </span>
                        <span className="font-mono text-[11px] tabular-nums opacity-75 mt-0.5">
                          {opt.badgeText}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="border-t border-[#EAEAEA] bg-[#F8F8F8] px-6 py-5 space-y-3">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <p className="text-xs text-[#666666]">
                    {size.label} · {FINISH_OPTIONS.find((f) => f.id === finish)?.name}
                  </p>
                  <p className="font-mono text-2xl tabular-nums text-[#111111] font-medium">
                    {formatUgx(priceUgx)}
                  </p>
                </div>
                <p className="text-xs text-[#666666]">Pay on delivery</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() => onAddToCart(artwork, sizeId, finish)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#111111] px-5 py-3 text-sm font-medium text-white hover:bg-[#2A2A2A] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  <span>Add to Cart</span>
                </button>
                <a
                  href={buildWhatsAppMockupUrl({
                    widthCm: size.widthCm,
                    heightCm: size.heightCm,
                    finish,
                    estimatedPriceUgx: priceUgx,
                    artworkTitle: artwork.title,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-[#111111]/25 bg-[#FFFFFF] px-4 py-3 text-sm font-medium text-[#111111] hover:border-[#111111] transition-colors whitespace-nowrap"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
