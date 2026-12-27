import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, FileText, X } from 'lucide-react';
import { BRAND_ASSETS } from '../data/catalog';
import { formatUgx } from '../utils/pricing';

interface SizeShowcaseSectionProps {
  onSelectSize: (sizeId: string) => void;
}

const SCALE_LADDER = [
  { id: '40x60', tier: 'Mini', w: 40, h: 60, price: 65_000, use: 'Desks & entryways' },
  { id: '60x80', tier: 'Classic', w: 60, h: 80, price: 100_000, use: 'Bedrooms & pairs' },
  { id: '80x80', tier: 'Square', w: 80, h: 80, price: 180_000, use: 'Above sideboards' },
  { id: '80x120', tier: 'Statement', w: 80, h: 120, price: 220_000, use: 'Lounges & corners' },
  { id: '180x120', tier: 'Grand', w: 180, h: 120, price: 1_000_000, use: 'Above 3-seat sofas' },
  { id: '240x150', tier: 'Extra-Wide', w: 240, h: 150, price: 1_500_000, use: 'Lobbies & boardrooms' },
];

export function SizeShowcaseSection({ onSelectSize }: SizeShowcaseSectionProps) {
  const [selectedId, setSelectedId] = useState('180x120');
  const [sheetOpen, setSheetOpen] = useState<'standard' | 'large' | null>(null);

  const active = SCALE_LADDER.find((s) => s.id === selectedId) ?? SCALE_LADDER[4];

  const frameWidthPx = (cm: number) => Math.max(40, Math.round((cm / 240) * 320));
  const frameHeightPx = (cm: number) => Math.max(44, Math.round((cm / 240) * 320));

  return (
    <section
      id="sizes"
      className="relative z-10 bg-[#FFFFFF] border-t border-[#EAEAEA] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-[#EAEAEA]">
          <div className="max-w-xl">
            <p className="text-xs tracking-[0.14em] uppercase text-[#666666]">
              Proportional Size Guide · Official UGX Rates
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl text-[#111111] [text-wrap:balance]">
              Measure the sofa,{' '}
              <em className="italic font-normal">not the guess.</em>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setSheetOpen('standard')}
            className="inline-flex items-center gap-2 rounded-sm border border-[#EAEAEA] bg-[#F8F8F8] px-4 py-2.5 text-xs font-medium text-[#111111] hover:border-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>View Official Price Sheets</span>
          </button>
        </div>

        {/* True-ratio architectural scale diagram + hairline selector ledger */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 bg-[#F8F8F8] border border-[#EAEAEA] p-8 sm:p-10 flex flex-col items-center justify-end min-h-[380px] sm:min-h-[430px] relative">
            <div className="absolute top-4 left-5 right-5 flex items-center justify-between text-[11px] font-mono tabular-nums text-[#666666]">
              <span>True Ratio Preview</span>
              <span>Reference Sofa · 220 cm</span>
            </div>

            <div className="flex flex-col items-center w-full mt-10">
              <motion.div
                layout
                transition={{ type: 'spring', stiffness: 200, damping: 26 }}
                style={{
                  width: `${frameWidthPx(active.w)}px`,
                  height: `${frameHeightPx(active.h)}px`,
                }}
                className="relative max-w-full border-[5px] border-[#111111] bg-[#FFFFFF] shadow-[0_18px_36px_-14px_rgba(17,17,17,0.22)] flex flex-col items-center justify-center p-2 text-center"
              >
                <span className="font-mono text-xs sm:text-sm font-medium tabular-nums text-[#111111] whitespace-nowrap">
                  {active.w} × {active.h}
                </span>
                <span className="text-[10px] text-[#666666] whitespace-nowrap mt-0.5">
                  {active.tier}
                </span>
              </motion.div>

              <div className="my-3 h-4 w-[1px] bg-[#D4D4D4]" aria-hidden="true" />

              <svg
                viewBox="0 0 300 68"
                className="w-[293px] max-w-full text-[#EAEAEA]"
                aria-hidden="true"
              >
                <rect x="14" y="6" width="272" height="30" rx="4" fill="currentColor" stroke="#CCCCCC" strokeWidth="1.2" />
                <rect x="4" y="22" width="18" height="34" rx="3" fill="#E2E2E2" stroke="#CCCCCC" strokeWidth="1.2" />
                <rect x="278" y="22" width="18" height="34" rx="3" fill="#E2E2E2" stroke="#CCCCCC" strokeWidth="1.2" />
                <rect x="22" y="34" width="84" height="22" rx="2" fill="#F2F2F2" stroke="#CCCCCC" strokeWidth="1.2" />
                <rect x="108" y="34" width="84" height="22" rx="2" fill="#F2F2F2" stroke="#CCCCCC" strokeWidth="1.2" />
                <rect x="194" y="34" width="84" height="22" rx="2" fill="#F2F2F2" stroke="#CCCCCC" strokeWidth="1.2" />
                <rect x="20" y="56" width="6" height="10" fill="#999999" />
                <rect x="274" y="56" width="6" height="10" fill="#999999" />
              </svg>

              <p className="mt-3 font-mono text-[11px] tabular-nums text-[#666666]">
                {active.use} · Frame included in price
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <div className="border-t border-[#EAEAEA]">
              {SCALE_LADDER.map((item) => {
                const isSelected = item.id === selectedId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`w-full flex items-baseline justify-between gap-4 py-4 px-3 border-b border-[#EAEAEA] text-left transition-colors cursor-pointer ${
                      isSelected ? 'bg-[#111111] text-white' : 'hover:bg-[#F8F8F8] text-[#111111]'
                    }`}
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-sm sm:text-base tabular-nums font-medium whitespace-nowrap">
                        {item.w} × {item.h} cm
                      </span>
                      <span
                        className={`text-xs whitespace-nowrap ${
                          isSelected ? 'text-white/70' : 'text-[#666666]'
                        }`}
                      >
                        {item.tier}
                      </span>
                    </div>
                    <span className="font-mono text-xs sm:text-sm tabular-nums whitespace-nowrap shrink-0">
                      {formatUgx(item.price)}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-between gap-4">
              <p className="text-xs text-[#666666] max-w-[230px]">
                Free Kampala delivery &amp; hanging on orders UGX 500,000+.
              </p>
              <button
                type="button"
                onClick={() => onSelectSize(active.id)}
                className="inline-flex items-center gap-1.5 rounded-sm bg-[#111111] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#2A2A2A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Open in 3D Room</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Official Price Sheet Lightbox Modal */}
      <AnimatePresence>
        {sheetOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/65 backdrop-blur-sm p-4"
            onClick={() => setSheetOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Official Foliar Frames price sheets"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] flex flex-col bg-[#FFFFFF] border border-[#EAEAEA] overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#EAEAEA] px-5 py-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSheetOpen('standard')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-sm cursor-pointer whitespace-nowrap ${
                      sheetOpen === 'standard'
                        ? 'bg-[#111111] text-white'
                        : 'text-[#666666] hover:text-[#111111]'
                    }`}
                  >
                    Standard &amp; Square
                  </button>
                  <button
                    type="button"
                    onClick={() => setSheetOpen('large')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-sm cursor-pointer whitespace-nowrap ${
                      sheetOpen === 'large'
                        ? 'bg-[#111111] text-white'
                        : 'text-[#666666] hover:text-[#111111]'
                    }`}
                  >
                    Large &amp; Extra-Wide
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setSheetOpen(null)}
                  aria-label="Close price sheet"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-[#666666] hover:text-[#111111] hover:bg-black/5 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="overflow-y-auto bg-[#F8F8F8] p-4 sm:p-6 flex justify-center">
                <img
                  src={sheetOpen === 'standard' ? BRAND_ASSETS.priceSheetStandard : BRAND_ASSETS.priceSheetLarge}
                  alt={sheetOpen === 'standard' ? 'Foliar Frames standard price sheet' : 'Foliar Frames large price sheet'}
                  referrerPolicy="no-referrer"
                  className="max-h-[70vh] w-auto object-contain shadow-md"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
