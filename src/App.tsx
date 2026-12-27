import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ARTWORKS, type Artwork, type BundleOffer } from './data/catalog';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ArtworkGallerySection } from './components/ArtworkGallerySection';
import { CustomEstimatorSection } from './components/CustomEstimatorSection';
import { SizeShowcaseSection } from './components/SizeShowcaseSection';
import { CraftStorySection } from './components/CraftStorySection';
import { BundlesAndTradeSection } from './components/BundlesAndTradeSection';
import { ArtworkDetailDrawer } from './components/ArtworkDetailDrawer';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import {
  estimateBasePriceUgx,
  normalizeDimensions,
  OFFICIAL_SIZES,
  type CartItem,
  type FinishId,
} from './utils/pricing';

const CART_STORAGE_KEY = 'foliar_frames_cart_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(loadInitialCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);

  const [estimatorWidth, setEstimatorWidth] = useState(120);
  const [estimatorHeight, setEstimatorHeight] = useState(80);
  const [estimatorFinish, setEstimatorFinish] = useState<FinishId>('frame');
  const [estimatorArtwork, setEstimatorArtwork] = useState<Artwork>(
    ARTWORKS.find((a) => a.id === 'veiled-marble') ?? ARTWORKS[0]
  );

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota issues
    }
  }, [cartItems]);

  const addItemToCart = (newItem: Omit<CartItem, 'quantity'>) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === newItem.key);
      if (existing) {
        return prev.map((item) =>
          item.key === newItem.key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...newItem, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const handleQuickAdd = (artwork: Artwork, sizeId: string) => {
    const size = OFFICIAL_SIZES.find((s) => s.id === sizeId) ?? OFFICIAL_SIZES[1];
    addItemToCart({
      key: `${artwork.id}-${size.id}-frame`,
      artworkId: artwork.id,
      title: artwork.title,
      collection: artwork.collection,
      image: artwork.image,
      imagePosition: artwork.imagePosition,
      widthCm: size.widthCm,
      heightCm: size.heightCm,
      finish: 'frame',
      unitBasePriceUgx: size.basePriceUgx,
    });
  };

  const handleAddFromDrawer = (artwork: Artwork, sizeId: string, finish: FinishId) => {
    const size = OFFICIAL_SIZES.find((s) => s.id === sizeId) ?? OFFICIAL_SIZES[1];
    addItemToCart({
      key: `${artwork.id}-${size.id}-${finish}`,
      artworkId: artwork.id,
      title: artwork.title,
      collection: artwork.collection,
      image: artwork.image,
      imagePosition: artwork.imagePosition,
      widthCm: size.widthCm,
      heightCm: size.heightCm,
      finish,
      unitBasePriceUgx: size.basePriceUgx,
    });
    setSelectedArtwork(null);
  };

  const handleAddCustomToCart = (
    artwork: Artwork,
    widthCm: number,
    heightCm: number,
    finish: FinishId
  ) => {
    const norm = normalizeDimensions(widthCm, heightCm);
    const est = estimateBasePriceUgx(norm.widthCm, norm.heightCm);
    addItemToCart({
      key: `custom-${artwork.id}-${norm.widthCm}x${norm.heightCm}-${finish}`,
      artworkId: artwork.id,
      title: artwork.title,
      collection: artwork.collection,
      image: artwork.image,
      imagePosition: artwork.imagePosition,
      widthCm: norm.widthCm,
      heightCm: norm.heightCm,
      finish,
      unitBasePriceUgx: est.basePriceUgx,
      isCustomSize: !est.isExactOfficial,
    });
  };

  const handleAddBundle = (bundle: BundleOffer) => {
    addItemToCart({
      key: `bundle-${bundle.id}`,
      artworkId: bundle.id,
      title: bundle.name,
      collection: 'Bundle Set',
      image: bundle.image,
      widthCm: 80,
      heightCm: 80,
      finish: 'frame',
      unitBasePriceUgx: bundle.bundlePriceUgx,
      isBundle: true,
      bundleSummary: bundle.piecesLabel,
    });
  };

  const scrollToEstimatorWith = (artwork?: Artwork, sizeId?: string) => {
    if (artwork) setEstimatorArtwork(artwork);
    if (sizeId) {
      const size = OFFICIAL_SIZES.find((s) => s.id === sizeId);
      if (size) {
        setEstimatorWidth(size.widthCm);
        setEstimatorHeight(size.heightCm);
      }
    }
    setSelectedArtwork(null);
    const el = document.getElementById('custom');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FFFFFF] text-[#111111]">
        <Navbar cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

        <main>
          <HeroSection onSelectArtwork={(art) => setSelectedArtwork(art)} />

          <ArtworkGallerySection
            onSelectArtwork={(art) => setSelectedArtwork(art)}
            onQuickAdd={handleQuickAdd}
            onCustomizeInStudio={(art) => scrollToEstimatorWith(art, art.defaultSizeId)}
          />

          <CustomEstimatorSection
            widthCm={estimatorWidth}
            heightCm={estimatorHeight}
            finish={estimatorFinish}
            previewArtwork={estimatorArtwork}
            onWidthChange={setEstimatorWidth}
            onHeightChange={setEstimatorHeight}
            onFinishChange={setEstimatorFinish}
            onPreviewArtworkChange={setEstimatorArtwork}
            onAddCustomToCart={handleAddCustomToCart}
          />

          <SizeShowcaseSection
            onSelectSize={(sizeId) => scrollToEstimatorWith(undefined, sizeId)}
          />

          <CraftStorySection />

          <BundlesAndTradeSection onAddBundle={handleAddBundle} />
        </main>

        <Footer />

        <ArtworkDetailDrawer
          artwork={selectedArtwork}
          onClose={() => setSelectedArtwork(null)}
          onAddToCart={handleAddFromDrawer}
          onOpenEstimator={(art, sizeId) => scrollToEstimatorWith(art, sizeId)}
        />

        <CartDrawer
          open={cartOpen}
          items={cartItems}
          onClose={() => setCartOpen(false)}
          onUpdateQty={(key, delta) => {
            setCartItems((prev) =>
              prev
                .map((item) =>
                  item.key === key ? { ...item, quantity: item.quantity + delta } : item
                )
                .filter((item) => item.quantity > 0)
            );
          }}
          onRemoveItem={(key) => {
            setCartItems((prev) => prev.filter((item) => item.key !== key));
          }}
          onClearCart={() => setCartItems([])}
        />
      </div>
    </MotionConfig>
  );
}
