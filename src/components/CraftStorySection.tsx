import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BRAND_ASSETS, CRAFT_STEPS } from '../data/catalog';

export function CraftStorySection() {
  const [activeStep, setActiveStep] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);

  const current = CRAFT_STEPS[activeStep];

  return (
    <section
      id="craft"
      className="relative z-10 bg-[#FFFFFF] border-t border-[#EAEAEA] py-20 lg:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl mb-12">
          <p className="text-xs tracking-[0.14em] uppercase text-[#666666]">
            How It Works · Kampala Workshop
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl text-[#111111] [text-wrap:balance]">
            From pixels to your wall{' '}
            <em className="italic font-normal">in days, not weeks.</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6 border-t border-[#EAEAEA]">
            {CRAFT_STEPS.map((step, i) => {
              const isActive = i === activeStep;
              return (
                <button
                  key={step.index}
                  type="button"
                  onClick={() => setActiveStep(i)}
                  aria-expanded={isActive}
                  className={`w-full text-left py-6 px-4 border-b border-[#EAEAEA] transition-colors cursor-pointer ${
                    isActive ? 'bg-[#F8F8F8]' : 'hover:bg-[#F8F8F8]/60'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isActive ? 'text-[#111111] font-semibold' : 'text-[#666666]'
                        }`}
                      >
                        {step.index}
                      </span>
                      <span className="font-display text-2xl text-[#111111]">
                        {step.title}
                      </span>
                    </div>
                  </div>
                  <p className="mt-2 pl-8 text-sm sm:text-base font-medium text-[#111111]">
                    {step.headline}
                  </p>
                  <p className="mt-1.5 pl-8 text-sm leading-relaxed text-[#666666]">
                    {step.description}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F8F8F8] border border-[#EAEAEA] shadow-[0_24px_60px_-30px_rgba(17,17,17,0.2)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.index}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full w-full"
                >
                  {current.usesVideo && !videoFailed ? (
                    <video
                      src={BRAND_ASSETS.studioPanVideo}
                      autoPlay
                      loop
                      muted
                      playsInline
                      onError={() => setVideoFailed(true)}
                      className="h-full w-full object-cover object-center"
                    />
                  ) : (
                    <img
                      src={current.image}
                      alt={`${current.title} — ${current.headline}`}
                      referrerPolicy="no-referrer"
                      style={{ objectPosition: current.imagePosition ?? '50% 50%' }}
                      className="h-full w-full object-cover"
                    />
                  )}
                </motion.div>
              </AnimatePresence>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#111111]/82 to-transparent"
              />
              <div className="absolute inset-x-5 bottom-5 text-white">
                <p className="font-mono text-[11px] tabular-nums tracking-[0.12em] uppercase text-white/75">
                  Step {current.index} of 04
                </p>
                <p className="mt-1 text-sm font-medium text-white">
                  {current.detail}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
