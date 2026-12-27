import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, SlidersHorizontal } from 'lucide-react';
import {
  ARTWORKS,
  COLLECTIONS,
  type Artwork,
  type CollectionId,
} from '../data/catalog';
import { TiltCanvasFrame } from './TiltCanvasFrame';
import { formatUgx, OFFICIAL_SIZES } from '../utils/pricing';

interface ArtworkGallerySectionProps {
  onSelectArtwork: (artwork: Artwork) => void;
  onQuickAdd: (artwork: Artwork, sizeId: string) => void;
  onCustomizeInStudio: (artwork: Artwork) => void;
}

const FRAME_TONES: Record<Artwork['id'], 'oak' | 'walnut' | 'gallery'> = {
  'afterglow-match': 'gallery',
  'liquid-chrome': 'walnut',
  'fastback-69': 'oak',
  'emerald-mona': 'gallery',
  'veiled-marble': 'walnut',
  'pine-summit': 'oak',
};

const SPAN_LAYOUT: Record<Artwork['id'], { colClass: string; aspectClass: string }> = {
  'afterglow-match': { colClass: 'lg:col-span-5', aspectClass: 'aspect-square' },
  'veiled-marble': { colClass: 'lg:col-span-7', aspectClass: 'aspect-[16/10]' },
  'liquid-chrome': { colClass: 'lg:col-span-4', aspectClass: 'aspect-[3/4]' },
  'fastback-69': { colClass: 'lg:col-span-4', aspectClass: 'aspect-[3/4]' },
  'emerald-mona': { colClass: 'lg:col-span-4', aspectClass: 'aspect-[3/4]' },
  'pine-summit': { colClass: 'lg:col-span-12', aspectClass: 'aspect-[16/7]' },
};

const LOOKBOOK_ORDER: Record<Artwork['id'], number> = {
  'afterglow-match': 0,
  'veiled-marble': 1,
  'liquid-chrome': 2,
  'fastback-69': 3,
  'emerald-mona': 4,
  'pine-summit': 5,
};

export function ArtworkGallerySection({
  onSelectArtwork,
  onQuickAdd,
  onCustomizeInStudio,
}: ArtworkGallerySectionProps) {
  const [activeCollection, setActiveCollection] = useState<CollectionId>('All');
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>(() =>
    Object.fromEntries(ARTWORKS.map((art) => [art.id, art.defaultSizeId]))
  );

  const visibleArtworks =
    activeCollection === 'All'
      ? [...ARTWORKS].sort((a, b) => LOOKBOOK_ORDER[a.id] - LOOKBOOK_ORDER[b.id])
      : ARTWORKS.filter((art) => art.collection === activeCollection);

  const getPriceForSize = (sizeId: string) =>
    OFFICIAL_SIZES.find((s) => s.id === sizeId)?.basePriceUgx ?? 65_000;

  return (
    <section
      id="collection"
      className="relative z-10 bg-[#FFFFFF] border-t border-[#EAEAEA] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Editorial gallery header + minimal neutral filter bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#EAEAEA]">
          <div className="max-w-xl">
            <p className="text-xs tracking-[0.14em] uppercase text-[#666666]">
              The Gallery Wall · Made to Order
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl text-[#111111] [text-wrap:balance]">
              Curated pieces hung for{' '}
              <em className="italic font-normal">real rooms.</em>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter artworks by collection"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F8F8F8] border border-[#EAEAEA] rounded-sm shrink-0"
          >
            {COLLECTIONS.map((col) => {
              const active = col === activeCollection;
              const shortLabel = col === 'All' ? 'All Works' : col.replace('Foliar ', '');
              return (
                <button
                  key={col}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveCollection(col)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#111111] text-white'
                      : 'text-[#666666] hover:text-[#111111]'
                  }`}
                >
                  {shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric pure-white gallery grid with subtle 3D tilt-on-hover */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-16">
          <AnimatePresence mode="popLayout">
            {visibleArtworks.map((art, index) => {
              const sizeId = selectedSizes[art.id] ?? art.defaultSizeId;
              const currentPrice = getPriceForSize(sizeId);
              const isAll = activeCollection === 'All';
              const layout = isAll
                ? SPAN_LAYOUT[art.id]
                : { colClass: 'lg:col-span-6', aspectClass: 'aspect-[4/3]' };

              return (
                <motion.article
                  key={art.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(index * 0.05, 0.2),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`group flex flex-col justify-between ${layout.colClass}`}
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectArtwork(art)}
                      aria-label={`View details for ${art.title}`}
                      className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-4"
                    >
                      <TiltCanvasFrame
                        src={art.image}
                        alt={`${art.title} — ${art.subtitle}`}
                        objectPosition={art.previewOrigin ?? art.imagePosition}
                        cropScale={art.previewScale ?? 1}
                        aspectClass={layout.aspectClass}
                        frameTone={FRAME_TONES[art.id]}
                        maxTilt={6}
                      />
                    </button>

                    <div className="mt-5 flex items-baseline justify-between gap-4">
                      <div>
                        <p className="text-xs text-[#666666]">
                          {art.collection}
                          {art.editionNote && (
                            <>
                              <span aria-hidden="true" className="mx-1.5 text-[#CCCCCC]">·</span>
                              <span>{art.editionNote}</span>
                            </>
                          )}
                        </p>
                        <button
                          type="button"
                          onClick={() => onSelectArtwork(art)}
                          className="mt-1 font-display text-2xl sm:text-[26px] text-[#111111] hover:underline underline-offset-4 text-left cursor-pointer"
                        >
                          {art.title}
                        </button>
                      </div>

                      <span className="font-mono text-sm tabular-nums text-[#111111] font-medium whitespace-nowrap shrink-0">
                        {formatUgx(currentPrice)}
                      </span>
                    </div>

                    <p className="mt-1 text-sm text-[#666666]">{art.subtitle}</p>
                  </div>

                  {/* Quiet single-row control strip */}
                  <div className="mt-4 pt-3.5 border-t border-[#EAEAEA] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-1" role="group" aria-label={`Select size for ${art.title}`}>
                      {(['40x60', '80x80'] as const).map((sid) => {
                        const active = sizeId === sid;
                        return (
                          <button
                            key={sid}
                            type="button"
                            onClick={() =>
                              setSelectedSizes((prev) => ({ ...prev, [art.id]: sid }))
                            }
                            className={`px-2.5 py-1 font-mono text-[11px] tabular-nums rounded-sm border transition-colors cursor-pointer whitespace-nowrap ${
                              active
                                ? 'border-[#111111] bg-[#111111] text-white'
                                : 'border-[#EAEAEA] bg-[#F8F8F8] text-[#666666] hover:border-[#111111]/40 hover:text-[#111111]'
                            }`}
                          >
                            {sid.replace('x', '×')}
                          </button>
                        );
                      })}
                      <button
                        type="button"
                        onClick={() => onCustomizeInStudio(art)}
                        aria-label={`Try ${art.title} in 3D room studio`}
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium rounded-sm border border-[#EAEAEA] bg-[#F8F8F8] text-[#666666] hover:text-[#111111] hover:border-[#111111]/40 cursor-pointer whitespace-nowrap"
                      >
                        <SlidersHorizontal className="h-3 w-3" aria-hidden="true" />
                        <span>3D Room</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onQuickAdd(art, sizeId)}
                      aria-label={`Add ${art.title} to bag`}
                      className="inline-flex items-center gap-1.5 rounded-sm bg-[#111111] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#2A2A2A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
