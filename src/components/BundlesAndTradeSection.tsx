import { ArrowUpRight, Plus } from 'lucide-react';
import { BUNDLE_OFFERS, TRADE_HIGHLIGHTS, type BundleOffer } from '../data/catalog';
import { formatUgx, WHATSAPP_NUMBER_PLACEHOLDER } from '../utils/pricing';

interface BundlesAndTradeSectionProps {
  onAddBundle: (bundle: BundleOffer) => void;
}

export function BundlesAndTradeSection({ onAddBundle }: BundlesAndTradeSectionProps) {
  return (
    <section
      id="bundles"
      className="relative z-10 bg-[#FFFFFF] border-t border-[#EAEAEA] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-[#EAEAEA]">
          <div>
            <p className="text-xs tracking-[0.14em] uppercase text-[#666666]">
              Finished Walls
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl text-[#111111] [text-wrap:balance]">
              Bundles that save{' '}
              <em className="italic font-normal">the guesswork.</em>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#666666]">
            Coordinated sets priced below single pieces. Never pay for a blank wall twice.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10">
          {BUNDLE_OFFERS.map((bundle) => {
            const savings = bundle.regularPriceUgx - bundle.bundlePriceUgx;
            return (
              <article
                key={bundle.id}
                className="flex flex-col justify-between bg-[#F8F8F8] border border-[#EAEAEA] overflow-hidden shadow-[0_14px_34px_-24px_rgba(17,17,17,0.16)]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#F2F2F2]">
                  <img
                    src={bundle.image}
                    alt={bundle.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs text-[#666666]">
                      {bundle.piecesLabel}
                      <span aria-hidden="true" className="mx-1.5 text-[#CCCCCC]">·</span>
                      <span className="text-[#0B7F75] font-medium">Save {formatUgx(savings)}</span>
                    </p>
                    <h3 className="mt-2 font-display text-2xl text-[#111111]">{bundle.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#666666]">
                      {bundle.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#EAEAEA] flex items-center justify-between gap-4">
                    <div>
                      <p className="font-mono text-lg tabular-nums text-[#111111] font-medium">
                        {formatUgx(bundle.bundlePriceUgx)}
                      </p>
                      <p className="font-mono text-xs tabular-nums text-[#666666] line-through">
                        {formatUgx(bundle.regularPriceUgx)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onAddBundle(bundle)}
                      className="inline-flex items-center gap-1.5 rounded-sm bg-[#111111] px-4 py-2 text-xs font-medium text-white hover:bg-[#2A2A2A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Add Set</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-20 pt-14 border-t border-[#EAEAEA] grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.14em] uppercase text-[#666666]">
              Trade &amp; Venues
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl text-[#111111] [text-wrap:balance]">
              Built for Kampala’s cafés, salons &amp; studios.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#666666]">
              Volume pricing, 24-hour space mockups, and 10–15% designer trade terms. Orders above UGX 800,000 require a purchase order and 50–70% deposit.
            </p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER_PLACEHOLDER}?text=${encodeURIComponent(
                'Hi Foliar Frames! I am enquiring about a Space Package or Foliar Corner for my business in Kampala.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#111111] border-b border-[#111111]/40 pb-1 hover:border-[#111111] transition-colors"
            >
              <span>Enquire on WhatsApp</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-7 border-t border-[#EAEAEA]">
            {TRADE_HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 py-5 border-b border-[#EAEAEA]"
              >
                <div>
                  <h3 className="font-display text-xl text-[#111111]">{item.title}</h3>
                  <p className="mt-1 text-sm text-[#666666]">{item.detail}</p>
                </div>
                <span className="font-mono text-sm tabular-nums font-medium text-[#111111] whitespace-nowrap shrink-0">
                  {item.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
