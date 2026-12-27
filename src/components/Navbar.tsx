import { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { BRAND_ASSETS } from '../data/catalog';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-white/94 backdrop-blur-md border-b border-[#EAEAEA]'
          : 'bg-white/90 backdrop-blur-sm border-b border-[#EAEAEA]/70'
      }`}
    >
      <div className="mx-auto flex h-[74px] md:h-[86px] max-w-[1440px] items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-10">
        {/* Zone 1: Noticeably enlarged Foliar script logo (~32% larger) */}
        <a
          href="#top"
          aria-label="Foliar home"
          className="inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-sm"
        >
          <span className="relative block h-13 w-32 sm:h-15 sm:w-40 md:h-[68px] md:w-44 overflow-hidden">
            <img
              src={BRAND_ASSETS.logo}
              alt="Foliar"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center scale-[1.12]"
            />
          </span>
        </a>

        {/* Zone 2: Minimal single-line links */}
        <nav aria-label="Primary" className="flex items-center gap-4 sm:gap-8">
          <a
            href="#collection"
            className="text-xs sm:text-sm font-medium text-[#666666] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0 underline-offset-8 hover:underline"
          >
            Gallery
          </a>
          <a
            href="#custom"
            className="text-xs sm:text-sm font-medium text-[#666666] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0 underline-offset-8 hover:underline"
          >
            <span className="sm:hidden">Sizes</span>
            <span className="hidden sm:inline">Custom Sizes</span>
          </a>
          <a
            href="#craft"
            className="hidden sm:inline text-sm font-medium text-[#666666] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0 underline-offset-8 hover:underline"
          >
            How It Works
          </a>
        </nav>

        {/* Zone 3: Single clean Cart button with item count badge */}
        <button
          type="button"
          onClick={onOpenCart}
          aria-label={`Open cart with ${cartCount} items`}
          className="inline-flex items-center gap-2 rounded-sm bg-[#111111] px-3.5 sm:px-5 py-2 text-xs sm:text-sm font-medium text-white hover:bg-[#2A2A2A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
        >
          <ShoppingBag className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">Cart</span>
          <span className="font-mono text-xs tabular-nums leading-none bg-white/16 px-1.5 py-0.5 rounded-sm">
            {cartCount}
          </span>
        </button>
      </div>
    </header>
  );
}
