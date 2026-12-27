export type CollectionId = 'All' | 'Foliar Faces' | 'Foliar Heat' | 'Foliar Bloom' | 'Foliar Studio';

export interface Artwork {
  id: string;
  title: string;
  collection: Exclude<CollectionId, 'All'>;
  subtitle: string;
  description: string;
  bestFor: string;
  image: string;
  imagePosition: string;
  previewScale?: number;
  previewOrigin?: string;
  defaultSizeId: string;
  orientation: 'portrait' | 'landscape' | 'square';
  editionNote?: string;
}

export interface BundleOffer {
  id: string;
  name: string;
  description: string;
  piecesLabel: string;
  bundlePriceUgx: number;
  regularPriceUgx: number;
  image: string;
}

export interface CraftStep {
  index: string;
  title: string;
  headline: string;
  description: string;
  detail: string;
  image: string;
  imagePosition?: string;
  usesVideo?: boolean;
}

export interface SizeShowcaseCard {
  id: string;
  sizeId: string;
  tier: string;
  dimensions: string;
  priceLabel: string;
  wallGuide: string;
  aspectClass: string;
  image: string;
  imagePosition: string;
  freeInstall: boolean;
}

export const BRAND_ASSETS = {
  logo: '/assets/aistudio/LOGO_84698c1b.png',
  heroVideo: '/assets/aistudio/Camera_gliding_toward_wall_sign_c3cbfc77_3538a22a.mp4',
  studioPanVideo: '/assets/aistudio/Handheld_camera_panning_left_ind__5f3d40af_0ac5ccc6.mp4',
  priceSheetStandard: '/assets/aistudio/image_e621d6f1.png',
  priceSheetLarge: '/assets/aistudio/image_c42634df.png',
};

export const COLLECTIONS: CollectionId[] = [
  'All',
  'Foliar Faces',
  'Foliar Heat',
  'Foliar Bloom',
  'Foliar Studio',
];

// All 6 real studio canvas photos attached by the user — zero generic placeholders
export const ARTWORKS: Artwork[] = [
  {
    id: 'afterglow-match',
    title: 'Afterglow Match',
    collection: 'Foliar Heat',
    subtitle: 'Dramatic flame portrait on matte canvas',
    description:
      'High-contrast amber and crimson studio study. Warm firelight cuts through deep espresso shadow to anchor lounges, bars, and bold living rooms.',
    bestFor: 'Lounges, bars, barbershops & warm interiors',
    image: '/assets/aistudio/Enlarging_and_mounting_artwork_df2766c7_2K_e033565a.jpg',
    imagePosition: '50% 48%',
    previewScale: 1.5,
    previewOrigin: '50% 51%',
    defaultSizeId: '80x80',
    orientation: 'square',
    editionNote: 'Thursday Drop',
  },
  {
    id: 'liquid-chrome',
    title: 'Liquid Chrome',
    collection: 'Foliar Faces',
    subtitle: 'Sculptural monochrome study on obsidian',
    description:
      'Specular silver reflections across a pure matte-black canvas ground. Designed to pop sharply against warm plaster, concrete, or charcoal feature walls.',
    bestFor: 'Modern apartments, offices & creative studios',
    image: '/assets/aistudio/Enlarging_and_mounting_artwork_6434c074_2K_c4ad06c8.jpg',
    imagePosition: '50% 48%',
    previewScale: 1.65,
    previewOrigin: '50% 52%',
    defaultSizeId: '80x120',
    orientation: 'portrait',
    editionNote: 'Studio Favorite',
  },
  {
    id: 'fastback-69',
    title: 'Fastback ’69',
    collection: 'Foliar Heat',
    subtitle: 'Pearl-white muscle silhouette, gallery crop',
    description:
      'Architectural automotive minimalism. Crisp studio lighting over a soft cool-grey canvas that expands bright rooms without competing with furniture.',
    bestFor: 'Living rooms, offices, man caves & cafés',
    image: '/assets/aistudio/Enlarging_artwork_on_display_stand_9fed4027_2K_8c592be1.jpg',
    imagePosition: '50% 50%',
    previewScale: 1.55,
    previewOrigin: '50% 49%',
    defaultSizeId: '80x100',
    orientation: 'portrait',
  },
  {
    id: 'emerald-mona',
    title: 'Emerald Muse',
    collection: 'Foliar Faces',
    subtitle: 'Classical oil remix in deep emerald satin',
    description:
      'Old-world sfumato collides with unapologetic Kampala wit. Deep jewel-green drapery and rich ochre tones make an instant conversation piece.',
    bestFor: 'Dining rooms, salons, lounges & boutique hotels',
    image: '/assets/aistudio/Enlarging_artwork_on_stand_a33e8a92_2K_35235b94.jpg',
    imagePosition: '50% 47%',
    previewScale: 1.65,
    previewOrigin: '50% 52%',
    defaultSizeId: '60x80',
    orientation: 'portrait',
    editionNote: 'Limited Run',
  },
  {
    id: 'veiled-marble',
    title: 'Veiled Silence',
    collection: 'Foliar Studio',
    subtitle: 'Wide classical bust against matte charcoal',
    description:
      'Quiet sculpted drapery stretched across a sweeping horizontal canvas. Built to anchor above sofas, boardroom credenzas, or hotel reception desks.',
    bestFor: 'Above sofas, lobbies, executive offices & bedrooms',
    image: '/assets/aistudio/Adjust_piece_on_stand_89f98102_2K_0ea30dd5.jpg',
    imagePosition: '50% 41%',
    previewScale: 1.42,
    previewOrigin: '50% 40%',
    defaultSizeId: '180x120',
    orientation: 'landscape',
    editionNote: 'Wide Statement',
  },
  {
    id: 'pine-summit',
    title: 'Pine Summit',
    collection: 'Foliar Bloom',
    subtitle: 'Minimalist windswept bonsai on warm chalk',
    description:
      'Botanical restraint with crisp emerald foliage anchored on mossy stone. Brings calm breathing space to airy bedrooms, spas, clinics, and reading corners.',
    bestFor: 'Bedrooms, spas, clinics & sunlit cafés',
    image: '/assets/aistudio/image.png_4a92f02b_b6aaec4f.jpg',
    imagePosition: '50% 50%',
    previewScale: 1.0,
    previewOrigin: '50% 50%',
    defaultSizeId: '60x80',
    orientation: 'landscape',
  },
];

export const CRAFT_STEPS: CraftStep[] = [
  {
    index: '01',
    title: 'Digital Art',
    headline: 'Original pixels built for bold colour.',
    description:
      'Every piece begins as high-resolution digital artwork tuned for deep shadow density and crisp gallery edges — or a custom brief built from your own room photo with a free 24-hour mockup.',
    detail: 'Free wall mockup within 24 hours on WhatsApp',
    image: '/assets/aistudio/Enlarging_and_mounting_artwork_6434c074_2K_c4ad06c8.jpg',
    imagePosition: '50% 46%',
  },
  {
    index: '02',
    title: 'Canvas Print',
    headline: 'Rich matte ink that holds every shade.',
    description:
      'Printed in batches on heavy textured canvas for zero glare under Kampala daylight or warm evening spotlights. Colours match the approved mockup before anything moves to the bench.',
    detail: 'Ready-made sizes in 2–3 days · Custom in 3–5 days',
    image: '/assets/aistudio/Enlarging_and_mounting_artwork_df2766c7_2K_e033565a.jpg',
    imagePosition: '50% 48%',
  },
  {
    index: '03',
    title: 'Wood Framing',
    headline: 'Hand-stretched over solid timber bars.',
    description:
      'Each canvas is tension-stretched square, neatly corner-folded, fitted with hanging hardware, quality checked by hand, and packed with corner protectors — ready to hang straight out of the wrap.',
    detail: 'All listed prices already include the wood frame',
    image: '/assets/aistudio/Adjust_piece_on_stand_89f98102_2K_0ea30dd5.jpg',
    imagePosition: '50% 45%',
    usesVideo: true,
  },
  {
    index: '04',
    title: 'Pay on Delivery',
    headline: 'See it on your wall first.',
    description:
      'No paying a shilling before you inspect it. Our rider calls 30 minutes ahead, brings it to your door around Kampala, and you pay cash or Mobile Money only once you love it on your wall.',
    detail: 'Free delivery & installation on Kampala orders UGX 500,000+',
    image: '/assets/aistudio/Enlarging_artwork_on_display_stand_9fed4027_2K_8c592be1.jpg',
    imagePosition: '50% 48%',
  },
];

export const SIZE_SHOWCASE: SizeShowcaseCard[] = [
  {
    id: 'showcase-mini',
    sizeId: '40x60',
    tier: 'Mini',
    dimensions: '40 × 60 cm',
    priceLabel: 'UGX 65,000',
    wallGuide: 'Desks, entryways & thoughtful gifts',
    aspectClass: 'aspect-[2/3] w-40 sm:w-48',
    image: '/assets/aistudio/Enlarging_artwork_on_stand_a33e8a92_2K_35235b94.jpg',
    imagePosition: '50% 46%',
    freeInstall: false,
  },
  {
    id: 'showcase-classic',
    sizeId: '60x80',
    tier: 'Classic',
    dimensions: '60 × 80 cm',
    priceLabel: 'UGX 100,000',
    wallGuide: 'Bedrooms, cafés & gallery-wall pairs',
    aspectClass: 'aspect-[3/4] w-48 sm:w-56',
    image: '/assets/aistudio/Enlarging_artwork_on_display_stand_9fed4027_2K_8c592be1.jpg',
    imagePosition: '50% 50%',
    freeInstall: false,
  },
  {
    id: 'showcase-square',
    sizeId: '80x80',
    tier: 'Standard Square',
    dimensions: '80 × 80 cm',
    priceLabel: 'UGX 180,000',
    wallGuide: 'Balanced statement above sideboards',
    aspectClass: 'aspect-square w-52 sm:w-64',
    image: '/assets/aistudio/Enlarging_and_mounting_artwork_df2766c7_2K_e033565a.jpg',
    imagePosition: '50% 48%',
    freeInstall: false,
  },
  {
    id: 'showcase-statement',
    sizeId: '80x120',
    tier: 'Statement',
    dimensions: '80 × 120 cm',
    priceLabel: 'UGX 220,000',
    wallGuide: 'Lounges, studios & feature corners',
    aspectClass: 'aspect-[2/3] w-52 sm:w-60',
    image: '/assets/aistudio/Enlarging_and_mounting_artwork_6434c074_2K_c4ad06c8.jpg',
    imagePosition: '50% 47%',
    freeInstall: false,
  },
  {
    id: 'showcase-grand',
    sizeId: '180x120',
    tier: 'Grand Wide',
    dimensions: '180 × 120 cm',
    priceLabel: 'UGX 1,000,000',
    wallGuide: 'Full-width centerpiece above 3-seat sofas',
    aspectClass: 'aspect-[3/2] w-64 sm:w-80',
    image: '/assets/aistudio/Adjust_piece_on_stand_89f98102_2K_0ea30dd5.jpg',
    imagePosition: '50% 45%',
    freeInstall: true,
  },
];

export const BUNDLE_OFFERS: BundleOffer[] = [
  {
    id: 'gift-pack',
    name: 'Gift Pack',
    description: 'One 40 × 60 cm wood-framed canvas wrapped with a message card for birthdays, weddings, or graduations.',
    piecesLabel: '1 × 40 × 60 cm + wrap',
    bundlePriceUgx: 72_000,
    regularPriceUgx: 75_000,
    image: '/assets/aistudio/Enlarging_artwork_on_stand_a33e8a92_2K_35235b94.jpg',
  },
  {
    id: 'couples-set',
    name: 'Couple’s Set',
    description: 'Two coordinated 80 × 80 cm framed pieces sized to hang together over a queen or king headboard.',
    piecesLabel: '2 × 80 × 80 cm',
    bundlePriceUgx: 325_000,
    regularPriceUgx: 360_000,
    image: '/assets/aistudio/Enlarging_and_mounting_artwork_df2766c7_2K_e033565a.jpg',
  },
  {
    id: 'gallery-trio',
    name: 'Gallery Trio',
    description: 'Two Classic (60 × 80 cm) flanks plus one Statement (80 × 120 cm) centerpiece. Finished wall in one order.',
    piecesLabel: '2 × 60×80 + 1 × 80×120',
    bundlePriceUgx: 380_000,
    regularPriceUgx: 420_000,
    image: '/assets/aistudio/Enlarging_and_mounting_artwork_6434c074_2K_c4ad06c8.jpg',
  },
];

export const TRADE_HIGHLIGHTS = [
  {
    title: 'Café Starter',
    price: 'UGX 500,000',
    detail: '1 Statement + 3 Classic framed pieces. Free Kampala delivery & installation.',
  },
  {
    title: 'Salon Glow',
    price: 'UGX 470,000',
    detail: '3 Standard + 2 Mini pieces colour-matched to your space.',
  },
  {
    title: 'Foliar Corners',
    price: '15% Venue Share',
    detail: 'Display 3–5 framed pieces with QR tags at zero upfront cost. We swap them monthly.',
  },
];

export type RoomSpaceId = 'living' | 'office' | 'bedroom' | 'cafe' | 'custom-wall';

export interface RoomSpacePreset {
  id: RoomSpaceId;
  label: string;
  image: string;
  wallWidthCm: number;
  anchorBottomPct: number;
  maxArtHeightPct: number;
  description: string;
}

export const ROOM_SPACES: RoomSpacePreset[] = [
  {
    id: 'living',
    label: 'Living Room',
    image: '/src/assets/images/room_living_modern_1798370222387.jpg',
    wallWidthCm: 480,
    anchorBottomPct: 41,
    maxArtHeightPct: 42,
    description: 'Sunlit plaster wall above a 220 cm linen sofa.',
  },
  {
    id: 'office',
    label: 'Office',
    image: '/src/assets/images/room_office_executive_1798370223627.jpg',
    wallWidthCm: 360,
    anchorBottomPct: 51,
    maxArtHeightPct: 37,
    description: 'Contemporary workspace wall above a walnut desk.',
  },
  {
    id: 'bedroom',
    label: 'Bedroom',
    image: '/src/assets/images/room_bedroom_calm_1798370224316.jpg',
    wallWidthCm: 420,
    anchorBottomPct: 48,
    maxArtHeightPct: 36,
    description: 'Serene alabaster wall above a taupe headboard.',
  },
  {
    id: 'cafe',
    label: 'Café & Lounge',
    image: '/src/assets/images/room_cafe_lounge_1798370223331.jpg',
    wallWidthCm: 500,
    anchorBottomPct: 46,
    maxArtHeightPct: 38,
    description: 'Limestone plaster above a cognac leather banquette.',
  },
];

export interface FrameColorSwatch {
  id: 'oak' | 'black' | 'walnut' | 'white';
  label: string;
  frameHex: string;
  sideHex: string;
  borderClass: string;
}

export const FRAME_COLOR_SWATCHES: FrameColorSwatch[] = [
  { id: 'oak', label: 'Natural Oak', frameHex: '#C5A078', sideHex: '#967452', borderClass: 'bg-[#C5A078]' },
  { id: 'walnut', label: 'Warm Walnut', frameHex: '#5A3E2B', sideHex: '#3D281A', borderClass: 'bg-[#5A3E2B]' },
  { id: 'black', label: 'Matte Black', frameHex: '#1C1530', sideHex: '#0F0B1A', borderClass: 'bg-[#1C1530]' },
  { id: 'white', label: 'Gallery White', frameHex: '#F3F1EE', sideHex: '#D8D4CE', borderClass: 'bg-[#F3F1EE]' },
];

export interface WallToneSwatch {
  id: 'gallery' | 'sand' | 'sage' | 'slate' | 'plum';
  label: string;
  swatchHex: string;
  overlayTint: string;
}

export const WALL_TONE_SWATCHES: WallToneSwatch[] = [
  { id: 'gallery', label: 'Original Light', swatchHex: '#F4F2EE', overlayTint: 'rgba(255,255,255,0)' },
  { id: 'sand', label: 'Warm Sand', swatchHex: '#DFD2C0', overlayTint: 'rgba(214,185,148,0.18)' },
  { id: 'sage', label: 'Quiet Sage', swatchHex: '#C7CFC6', overlayTint: 'rgba(130,155,132,0.18)' },
  { id: 'slate', label: 'Cool Slate', swatchHex: '#BCC3CF', overlayTint: 'rgba(105,120,148,0.18)' },
  { id: 'plum', label: 'Foliar Ink', swatchHex: '#2E2547', overlayTint: 'rgba(28,21,48,0.28)' },
];

