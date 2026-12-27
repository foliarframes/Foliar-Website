import { ArrowUpRight, Mail } from 'lucide-react';
import { BRAND_ASSETS } from '../data/catalog';
import { WHATSAPP_NUMBER_PLACEHOLDER } from '../utils/pricing';

export function Footer() {
  return (
    <footer className="bg-[#FFFFFF] text-[#111111] border-t border-[#EAEAEA]">
      <div className="foliar-spectrum-bar h-[2px] w-full" aria-hidden="true" />
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#EAEAEA]">
          <div className="md:col-span-5">
            <div className="relative h-12 w-32 overflow-hidden">
              <img
                src={BRAND_ASSETS.logo}
                alt="Foliar Frames"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#666666]">
              Digitally crafted art printed on matte canvas and framed in wood, made to order in Kampala, Uganda. Pay only once you see it on your wall.
            </p>
            <p className="mt-3 text-xs text-[#666666]">
              Founded November 2026 · Naalya &amp; Greater Kampala
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#666666] mb-4">
              Explore
            </p>
            <ul className="space-y-2.5 text-sm text-[#111111]">
              <li><a href="#collection" className="hover:underline underline-offset-4">Gallery</a></li>
              <li><a href="#custom" className="hover:underline underline-offset-4">Custom Sizes &amp; 3D Room</a></li>
              <li><a href="#sizes" className="hover:underline underline-offset-4">Size Guide</a></li>
              <li><a href="#craft" className="hover:underline underline-offset-4">How It Works</a></li>
              <li><a href="#bundles" className="hover:underline underline-offset-4">Bundles &amp; Trade</a></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#666666] mb-4">
              Talk to the Studio
            </p>
            <p className="text-sm text-[#666666] mb-4">
              Send us a photo of your wall for a free mockup within 24 hours.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER_PLACEHOLDER}?text=${encodeURIComponent('Hi Foliar Frames! I would like to ask about a canvas piece.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#111111] hover:underline underline-offset-4 w-fit"
              >
                <span>WhatsApp Studio</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="mailto:foliarframes@gmail.com"
                className="inline-flex items-center gap-2 text-sm text-[#666666] hover:text-[#111111] transition-colors w-fit"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>foliarframes@gmail.com</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#666666]">
          <p>© 2026 Foliar Frames. Colour your walls.</p>
          <p>Pay on Delivery · MTN MoMo · Airtel Money · Card</p>
        </div>
      </div>
    </footer>
  );
}
