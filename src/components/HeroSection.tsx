import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowDownRight, ArrowLeft, ArrowUpRight, Eye } from 'lucide-react';
import { ARTWORKS, type Artwork } from '../data/catalog';
import { OFFICIAL_SIZES } from '../utils/pricing';

interface HeroSectionProps {
  onSelectArtwork: (artwork: Artwork) => void;
}

type WoodFinish = 'oak' | 'walnut' | 'black';

const ROOM_WALL_CLOSEUP_URL = '/src/assets/images/room_wall_closeup_1798374778410.jpg';

interface HangingSlotConfig {
  id: string;
  artworkId: string;
  wood: WoodFinish;
  wireHeightPx: number;
  widthClass: string;
  aspectClass: string;
  swayAmpDeg: number;
  swayDurationSec: number;
  swayDelaySec: number;
  sensitivity: number;
  retractTargetY: number;
  frameDepthPx: number;
  baseTiltY: number;
  enterFromX: number;
  enterDelay: number;
}

const WOOD_PALETTES: Record<
  WoodFinish,
  { face: string; side: string; bottom: string; bevel: string; name: string }
> = {
  oak: {
    face: '#C8A67F',
    side: '#95734E',
    bottom: '#7C5E3D',
    bevel: '#E2C6A5',
    name: 'Oak',
  },
  walnut: {
    face: '#5A3E2B',
    side: '#3B271A',
    bottom: '#2C1C12',
    bevel: '#785741',
    name: 'Walnut',
  },
  black: {
    face: '#181818',
    side: '#080808',
    bottom: '#050505',
    bevel: '#2E2E2E',
    name: 'Black',
  },
};

const HANGING_SLOTS: HangingSlotConfig[] = [
  {
    id: 'hang-1',
    artworkId: 'liquid-chrome',
    wood: 'black',
    wireHeightPx: 108,
    widthClass: 'w-[172px] sm:w-[190px] xl:w-[216px]',
    aspectClass: 'aspect-[3/4]',
    swayAmpDeg: 1.0,
    swayDurationSec: 6.4,
    swayDelaySec: -0.8,
    sensitivity: 1.05,
    retractTargetY: -340,
    frameDepthPx: 14,
    baseTiltY: 7,
    enterFromX: -280,
    enterDelay: 0.04,
  },
  {
    id: 'hang-2',
    artworkId: 'afterglow-match',
    wood: 'walnut',
    wireHeightPx: 54,
    widthClass: 'w-[186px] sm:w-[210px] xl:w-[238px]',
    aspectClass: 'aspect-square',
    swayAmpDeg: 0.85,
    swayDurationSec: 5.8,
    swayDelaySec: -2.4,
    sensitivity: 0.85,
    retractTargetY: -275,
    frameDepthPx: 16,
    baseTiltY: 3.5,
    enterFromX: -170,
    enterDelay: 0.14,
  },
  {
    id: 'hang-3',
    artworkId: 'veiled-marble',
    wood: 'oak',
    wireHeightPx: 86,
    widthClass: 'w-[228px] sm:w-[260px] xl:w-[306px]',
    aspectClass: 'aspect-[16/11]',
    swayAmpDeg: 0.68,
    swayDurationSec: 7.2,
    swayDelaySec: -1.1,
    sensitivity: 0.7,
    retractTargetY: -395,
    frameDepthPx: 18,
    baseTiltY: 0,
    enterFromX: 90,
    enterDelay: 0.08,
  },
  {
    id: 'hang-4',
    artworkId: 'emerald-mona',
    wood: 'black',
    wireHeightPx: 48,
    widthClass: 'w-[176px] sm:w-[196px] xl:w-[222px]',
    aspectClass: 'aspect-[3/4]',
    swayAmpDeg: 1.05,
    swayDurationSec: 6.1,
    swayDelaySec: -3.5,
    sensitivity: 0.95,
    retractTargetY: -290,
    frameDepthPx: 15,
    baseTiltY: -4,
    enterFromX: 180,
    enterDelay: 0.18,
  },
  {
    id: 'hang-5',
    artworkId: 'fastback-69',
    wood: 'oak',
    wireHeightPx: 98,
    widthClass: 'w-[176px] sm:w-[196px] xl:w-[222px]',
    aspectClass: 'aspect-[3/4]',
    swayAmpDeg: 0.9,
    swayDurationSec: 6.8,
    swayDelaySec: -1.9,
    sensitivity: 1.1,
    retractTargetY: -360,
    frameDepthPx: 14,
    baseTiltY: -7.5,
    enterFromX: 290,
    enterDelay: 0.06,
  },
];

interface HangingCanvasItemProps {
  slot: HangingSlotConfig;
  artwork: Artwork;
  index: number;
  isHovered: boolean;
  anyHovered: boolean;
  focusedIndex: number | null;
  focusCenterOffsetX: number;
  focusScale: number;
  smoothPointerX: MotionValue<number>;
  smoothPointerY: MotionValue<number>;
  smoothSwipeVelocity: MotionValue<number>;
  scrollYProgress: MotionValue<number>;
  slotRef: (el: HTMLDivElement | null) => void;
  onHoverStart: (id: string) => void;
  onHoverEnd: () => void;
  onFocusClick: (index: number, artwork: Artwork) => void;
  onOpenDrawer: (artwork: Artwork) => void;
}

function HangingCanvasItem({
  slot,
  artwork,
  index,
  isHovered,
  anyHovered,
  focusedIndex,
  focusCenterOffsetX,
  focusScale,
  smoothPointerX,
  smoothPointerY,
  smoothSwipeVelocity,
  scrollYProgress,
  slotRef,
  onHoverStart,
  onHoverEnd,
  onFocusClick,
  onOpenDrawer,
}: HangingCanvasItemProps) {
  const [imgError, setImgError] = useState(false);
  const wood = WOOD_PALETTES[slot.wood];
  const defaultSize = OFFICIAL_SIZES.find((s) => s.id === artwork.defaultSizeId);
  const sizeLabel = defaultSize ? `${defaultSize.widthCm} × ${defaultSize.heightCm}` : 'Custom';

  const isFocused = focusedIndex === index;
  const isDismissed = focusedIndex !== null && !isFocused;
  const dismissDirection = focusedIndex !== null && index < focusedIndex ? -1 : 1;

  // Wires retract upward smoothly as the user scrolls past the hero (paused while focused on wall)
  const retractY = useTransform(scrollYProgress, [0, 0.92], [0, slot.retractTargetY]);
  const retractScale = useTransform(scrollYProgress, [0, 0.92], [1, 0.94]);

  // Spring-driven pointer tilt + pendulum swing anchored at the top ceiling rail
  const rotateY = useTransform(
    smoothPointerX,
    [-1, 1],
    [slot.baseTiltY - 10 * slot.sensitivity, slot.baseTiltY + 10 * slot.sensitivity]
  );
  const focusedRotateY = useTransform(smoothPointerX, [-1, 1], [-8, 8]);
  const focusedRotateX = useTransform(smoothPointerY, [-1, 1], [6, -6]);
  const rotateX = useTransform(
    smoothPointerY,
    [-1, 1],
    [5 * slot.sensitivity, -5 * slot.sensitivity]
  );
  const pendulumZ = useTransform(
    [smoothPointerX, smoothSwipeVelocity],
    ([px, sv]) =>
      (px as number) * -2.2 * slot.sensitivity + (sv as number) * (index % 2 === 0 ? 1 : 0.85)
  );

  // Realistic dual-layer soft cast wall shadows move opposite the tilt angle
  const shadowX = useTransform(smoothPointerX, [-1, 1], [22, -18]);
  const shadowY = useTransform(smoothPointerY, [-1, 1], [14, 28]);
  const closeShadowX = useTransform(smoothPointerX, [-1, 1], [8, -6]);
  const closeShadowY = useTransform(smoothPointerY, [-1, 1], [6, 12]);
  const depth = slot.frameDepthPx;

  const targetX = isFocused
    ? focusCenterOffsetX
    : isDismissed
      ? dismissDirection * 900
      : 0;

  return (
    <motion.div
      ref={slotRef}
      style={{
        y: isFocused ? 0 : retractY,
        scale: isFocused ? 1 : retractScale,
      }}
      className={`relative flex flex-col items-center shrink-0 snap-center select-none will-change-transform ${
        isFocused ? 'z-30' : isHovered ? 'z-30' : anyHovered ? 'z-10' : 'z-20'
      }`}
    >
      {/* Horizontal rail glide: initial slide-in from left/right + Focus Mode parting */}
      <motion.div
        initial={{ opacity: 0, x: slot.enterFromX }}
        animate={{
          opacity: isDismissed ? 0 : 1,
          x: targetX,
        }}
        transition={{
          type: 'spring',
          stiffness: isDismissed ? 95 : 88,
          damping: isDismissed ? 22 : 19,
          mass: 0.95,
          delay: focusedIndex === null ? slot.enterDelay : 0,
        }}
        className={`will-change-transform ${isDismissed ? 'pointer-events-none' : ''}`}
      >
        {/* Interactive pendulum pivot anchored directly at the top rail */}
        <motion.div
          style={{
            rotateZ: isFocused ? 0 : pendulumZ,
            transformOrigin: '50% 0%',
          }}
          className="flex flex-col items-center"
        >
          <div
            className={`${isFocused ? '' : 'hanging-sway'} flex flex-col items-center`}
            style={
              {
                '--sway-amp': `${slot.swayAmpDeg}deg`,
                '--sway-dur': `${slot.swayDurationSec}s`,
                '--sway-delay': `${slot.swayDelaySec}s`,
              } as React.CSSProperties
            }
          >
            {/* Paired thin realistic vertical steel cables dropping from ceiling rail */}
            <div
              aria-hidden="true"
              className="relative flex justify-between transition-opacity duration-300"
              style={{
                height: `${isFocused ? Math.max(46, slot.wireHeightPx - 14) : slot.wireHeightPx}px`,
                width: '72%',
                opacity: isFocused ? 0.55 : 1,
              }}
            >
              <div className="relative flex flex-col items-center h-full">
                <span className="h-[5px] w-[5px] rounded-full bg-[#222222] shadow-[0_1px_2px_rgba(0,0,0,0.3)] -mt-[2px] shrink-0" />
                <span className="gallery-wire flex-1" />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[5px] bottom-[4px] left-[4px] w-[3px]"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(17,17,17,0) 0%, rgba(17,17,17,0.065) 50%, rgba(17,17,17,0) 100%)',
                  }}
                />
                <span className="h-[5px] w-[7px] rounded-t-[2px] border border-[#555555] bg-[#EAEAEA] shrink-0 -mb-[1px]" />
              </div>
              <div className="relative flex flex-col items-center h-full">
                <span className="h-[5px] w-[5px] rounded-full bg-[#222222] shadow-[0_1px_2px_rgba(0,0,0,0.3)] -mt-[2px] shrink-0" />
                <span className="gallery-wire flex-1" />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[5px] bottom-[4px] left-[4px] w-[3px]"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(17,17,17,0) 0%, rgba(17,17,17,0.065) 50%, rgba(17,17,17,0) 100%)',
                  }}
                />
                <span className="h-[5px] w-[7px] rounded-t-[2px] border border-[#555555] bg-[#EAEAEA] shrink-0 -mb-[1px]" />
              </div>
            </div>

            {/* 3D Extruded Wood-Framed Canvas */}
            <motion.button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (isFocused) {
                  onOpenDrawer(artwork);
                } else {
                  onFocusClick(index, artwork);
                }
              }}
              onMouseEnter={() => onHoverStart(slot.id)}
              onMouseLeave={onHoverEnd}
              onFocus={() => onHoverStart(slot.id)}
              onBlur={onHoverEnd}
              aria-label={
                isFocused
                  ? `Open sizes and order ${artwork.title}`
                  : `Preview ${artwork.title} on room wall — ${sizeLabel} cm in ${wood.name} frame`
              }
              data-testid={`hanging-frame-${artwork.id}`}
              style={{
                rotateY: isFocused ? focusedRotateY : isHovered ? 0 : rotateY,
                rotateX: isFocused ? focusedRotateX : isHovered ? 0 : rotateX,
                transformOrigin: '50% 0%',
              }}
              animate={{
                scale: isFocused ? focusScale : isHovered ? 1.05 : anyHovered ? 0.985 : 1,
                z: isFocused ? 56 : isHovered ? 40 : 0,
              }}
              transition={{ type: 'spring', stiffness: 185, damping: 24, mass: 0.78 }}
              className={`group relative cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-8 focus-visible:ring-offset-transparent ${slot.widthClass}`}
            >
              {/* CSS 3D solid wooden frame box with visible extruded side & bottom thickness */}
              <div className="preserve-3d relative w-full">
                {/* Dual-layer realistic soft cast shadows strictly behind the wood frame */}
                {/* Layer 1: Wide diffused ambient wall wash shadow */}
                <motion.div
                  aria-hidden="true"
                  style={{ x: shadowX, y: shadowY }}
                  animate={{
                    opacity: isFocused ? 0.46 : isHovered ? 0.34 : 0.24,
                    scale: isFocused ? 1.07 : isHovered ? 1.05 : 1.0,
                  }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="pointer-events-none absolute -inset-x-5 top-1 -bottom-7 -z-10 will-change-transform"
                >
                  <div
                    className="h-full w-full"
                    style={{
                      background:
                        'radial-gradient(ellipse 68% 66% at 50% 52%, rgba(17, 16, 14, 0.72) 0%, rgba(17, 16, 14, 0.34) 46%, rgba(17, 16, 14, 0.08) 72%, rgba(17, 16, 14, 0) 100%)',
                    }}
                  />
                </motion.div>
                {/* Layer 2: Tighter directional standoff shadow defining solid wood frame thickness */}
                <motion.div
                  aria-hidden="true"
                  style={{ x: closeShadowX, y: closeShadowY }}
                  animate={{
                    opacity: isFocused ? 0.36 : isHovered ? 0.28 : 0.19,
                    scale: isFocused ? 1.02 : isHovered ? 1.01 : 1.0,
                  }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="pointer-events-none absolute -inset-x-2 top-2 -bottom-3 -z-10 will-change-transform"
                >
                  <div
                    className="h-full w-full"
                    style={{
                      background:
                        'radial-gradient(ellipse 64% 64% at 50% 54%, rgba(17, 17, 17, 0.88) 0%, rgba(17, 17, 17, 0.56) 56%, rgba(17, 17, 17, 0.16) 80%, rgba(17, 17, 17, 0) 100%)',
                    }}
                  />
                </motion.div>

                {/* Front wood frame face */}
                <div
                  className="relative w-full p-[9px] sm:p-[10px]"
                  style={{
                    backgroundColor: wood.face,
                    boxShadow: `inset 0 0 0 1px ${wood.bevel}`,
                  }}
                >
                  <div className={`relative w-full overflow-hidden bg-[#F2F2F2] ${slot.aspectClass}`}>
                    {!imgError ? (
                      <img
                        src={artwork.image}
                        alt={`${artwork.title} — ${artwork.subtitle}`}
                        referrerPolicy="no-referrer"
                        draggable={false}
                        onError={() => setImgError(true)}
                        style={{
                          objectPosition: artwork.previewOrigin ?? artwork.imagePosition,
                          transformOrigin: artwork.previewOrigin ?? '50% 50%',
                          transform: `scale(${artwork.previewScale ?? 1})`,
                        }}
                        className="h-full w-full object-cover pointer-events-none"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#F4F4F4] p-4 text-center">
                        <span className="font-display text-sm text-[#666666]">{artwork.title}</span>
                      </div>
                    )}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/16 via-transparent to-black/10 opacity-70 transition-opacity duration-300 group-hover:opacity-95"
                    />
                  </div>
                </div>

                {/* Right extruded wood thickness edge */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 h-full"
                  style={{
                    width: `${depth}px`,
                    backgroundColor: wood.side,
                    transformOrigin: '100% 50%',
                    transform: `translateZ(-${depth}px) rotateY(-90deg)`,
                    backgroundImage:
                      'linear-gradient(180deg, rgba(255,255,255,0.12) 0%, rgba(0,0,0,0.22) 100%)',
                  }}
                />

                {/* Left extruded wood thickness edge */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 h-full"
                  style={{
                    width: `${depth}px`,
                    backgroundColor: wood.side,
                    transformOrigin: '0% 50%',
                    transform: `translateZ(-${depth}px) rotateY(90deg)`,
                    backgroundImage:
                      'linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(0,0,0,0.18) 100%)',
                  }}
                />

                {/* Bottom extruded wood thickness edge */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-0 w-full"
                  style={{
                    height: `${depth}px`,
                    backgroundColor: wood.bottom,
                    transformOrigin: '50% 100%',
                    transform: `translateZ(-${depth}px) rotateX(90deg)`,
                  }}
                />
              </div>

              {/* Minimal gallery placard (stays visible and elevates action when focused on room wall) */}
              <div
                className={`mt-3.5 flex items-center justify-between gap-2 px-2 py-1.5 bg-white/95 border-t border-[#EAEAEA] transition-all duration-200 ${
                  isFocused || isHovered
                    ? 'opacity-100 translate-y-0 shadow-[0_8px_20px_-14px_rgba(17,17,17,0.3)]'
                    : 'opacity-100 sm:opacity-0 sm:-translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0'
                }`}
              >
                <div className="min-w-0 flex-1 overflow-hidden">
                  <p className="font-display text-sm text-[#111111] truncate leading-tight">
                    {artwork.title}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] tabular-nums text-[#666666] truncate">
                    {sizeLabel} · {wood.name}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#111111] whitespace-nowrap shrink-0">
                  <Eye className="h-3 w-3" aria-hidden="true" />
                  <span>{isFocused ? 'Order' : 'View'}</span>
                </span>
              </div>
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function HeroSection({ onSelectArtwork }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const slotElsRef = useRef<(HTMLDivElement | null)[]>([]);
  const touchStartXRef = useRef<number | null>(null);

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const [focusCenterOffsetX, setFocusCenterOffsetX] = useState(0);
  const [focusScale, setFocusScale] = useState(1.2);
  const [wallBgFailed, setWallBgFailed] = useState(false);

  const rawPointerX = useMotionValue(0);
  const rawPointerY = useMotionValue(0);
  const rawSwipe = useMotionValue(0);

  const smoothPointerX = useSpring(rawPointerX, { stiffness: 120, damping: 20, mass: 0.7 });
  const smoothPointerY = useSpring(rawPointerY, { stiffness: 120, damping: 20, mass: 0.7 });
  const smoothSwipeVelocity = useSpring(rawSwipe, { stiffness: 140, damping: 14, mass: 0.8 });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const headlineY = useTransform(scrollYProgress, [0, 0.8], [0, -36]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.15]);

  const isFocusMode = focusedIndex !== null;

  useEffect(() => {
    if (!isFocusMode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFocusedIndex(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFocusMode]);

  const handleFocusFrame = (index: number) => {
    const slotEl = slotElsRef.current[index];
    const stageEl = stageRef.current;
    if (slotEl && stageEl) {
      const slotRect = slotEl.getBoundingClientRect();
      const stageRect = stageEl.getBoundingClientRect();
      const slotCenterX = slotRect.left + slotRect.width / 2;
      const stageCenterX = stageRect.left + stageRect.width / 2;
      setFocusCenterOffsetX(stageCenterX - slotCenterX);
      setFocusScale(window.innerWidth < 640 ? 1.08 : 1.22);
    } else {
      setFocusCenterOffsetX(0);
      setFocusScale(1.18);
    }
    setFocusedIndex(index);
    setHoveredId(null);
  };

  const handleDismissFocus = () => {
    setFocusedIndex(null);
    setFocusCenterOffsetX(0);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'touch') return;
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    rawPointerX.set(Math.max(-1, Math.min(1, nx)));
    rawPointerY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handlePointerLeave = () => {
    rawPointerX.set(0);
    rawPointerY.set(0);
    setHoveredId(null);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const startX = touchStartXRef.current;
    const curX = e.touches[0]?.clientX;
    if (startX == null || curX == null) return;
    const delta = Math.max(-120, Math.min(120, curX - startX));
    rawSwipe.set(delta * 0.05);
    rawPointerX.set(delta / 120);
  };

  const handleTouchEnd = () => {
    touchStartXRef.current = null;
    rawSwipe.set(0);
    rawPointerX.set(0);
  };

  return (
    <section
      id="top"
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative min-h-[100svh] w-full overflow-x-clip bg-[#FFFFFF] flex flex-col justify-between pt-[74px] md:pt-[86px]"
    >
      {/* Upper Hanging Exhibition Zone (pure white <-> room wall close-up crossfade) */}
      <div
        ref={stageRef}
        onClick={() => {
          if (isFocusMode) handleDismissFocus();
        }}
        className={`relative flex-1 flex flex-col justify-start overflow-x-clip ${
          isFocusMode ? 'cursor-pointer' : ''
        }`}
        style={{
          backgroundImage:
            'radial-gradient(ellipse 84% 68% at 50% 28%, #FFFFFF 0%, #FFFFFF 46%, #F6F6F4 100%)',
        }}
      >
        {/* Subtle white-cube overhead gallery lighting ambience (crossfades away during Focus Mode) */}
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{ opacity: isFocusMode ? 0 : 1 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          {/* Quiet top architectural wall shadow giving the rail physical depth */}
          <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#111111]/[0.055] via-[#111111]/[0.02] to-transparent" />
          {/* Feather-soft white gallery room falloff at outer left/right edges */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(ellipse 92% 78% at 50% 32%, rgba(255, 255, 255, 0) 56%, rgba(17, 17, 17, 0.032) 100%), linear-gradient(180deg, rgba(255, 255, 255, 0) 68%, rgba(255, 255, 255, 0.98) 100%)',
            }}
          />

          {/* Per-frame silky museum track-light wall-wash pools strictly behind all canvases */}
          <div className="mx-auto w-full max-w-[1440px] h-full flex items-start justify-start lg:justify-center gap-7 sm:gap-9 xl:gap-11 px-6 sm:px-8 lg:px-10">
            {HANGING_SLOTS.map((slot) => {
              const isBeamHovered = hoveredId === slot.id;
              const beamAnyHovered = hoveredId !== null;
              return (
                <motion.div
                  key={`spot-${slot.id}`}
                  animate={{
                    opacity: isBeamHovered ? 1 : beamAnyHovered ? 0.36 : 0.88,
                  }}
                  transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative shrink-0 h-full will-change-opacity ${slot.widthClass}`}
                >
                  {/* Soft overhead wall-wash scallop descending smoothly from the track light */}
                  <div
                    className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 w-[178%] h-[88%]"
                    style={{
                      background:
                        'radial-gradient(ellipse 46% 64% at 50% 10%, rgba(255, 254, 249, 1) 0%, rgba(255, 255, 255, 0.86) 36%, rgba(255, 255, 255, 0.25) 62%, rgba(255, 255, 255, 0) 84%)',
                    }}
                  />
                  {/* Quiet cool-neutral halo contrast framing each lit bay on the pure white wall */}
                  <div
                    className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[160%] h-[92%]"
                    style={{
                      background:
                        'radial-gradient(ellipse 44% 58% at 50% 34%, rgba(255, 255, 255, 0) 42%, rgba(17, 17, 17, 0.022) 72%, rgba(17, 17, 17, 0) 100%)',
                    }}
                  />
                  {/* Subtle bright wall pool directly behind the hanging canvas */}
                  <div
                    className="pointer-events-none absolute left-1/2 -translate-x-1/2 w-[144%] h-[68%]"
                    style={{
                      top: `${Math.max(20, slot.wireHeightPx - 14)}px`,
                      background:
                        'radial-gradient(ellipse 52% 52% at 50% 48%, rgba(255, 255, 255, 1) 0%, rgba(255, 253, 247, 0.78) 44%, rgba(255, 255, 255, 0) 100%)',
                    }}
                  />
                  {/* Whisper-soft halogen micro-glint directly beneath the gallery rail */}
                  <div
                    className="pointer-events-none absolute top-[2px] left-1/2 -translate-x-1/2 h-[4px] w-16 rounded-full"
                    style={{
                      background:
                        'radial-gradient(ellipse at center, rgba(255, 250, 232, 0.95) 0%, rgba(255, 255, 255, 0) 78%)',
                      boxShadow: '0 2px 14px 3px rgba(255, 248, 224, 0.72)',
                    }}
                  />
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Crossfading realistic sunlit room wall close-up backdrop (Focus Mode) */}
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{
            opacity: isFocusMode ? 1 : 0,
            scale: isFocusMode ? 1 : 1.03,
          }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-0 z-0 will-change-transform"
        >
          {!wallBgFailed ? (
            <img
              src={ROOM_WALL_CLOSEUP_URL}
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setWallBgFailed(true)}
              className="h-full w-full object-cover object-bottom"
            />
          ) : (
            <div className="h-full w-full bg-[#EFECE7]" />
          )}
          {/* Subtle top/bottom fade blending smoothly with gallery rail and white headline */}
          <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-white/55 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white via-white/45 to-transparent" />
        </motion.div>

        {/* Minimal Focus Mode dismiss button */}
        <AnimatePresence>
          {isFocusMode && (
            <motion.button
              key="back-to-gallery"
              type="button"
              data-testid="back-to-gallery-btn"
              onClick={(e) => {
                e.stopPropagation();
                handleDismissFocus();
              }}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-4 left-4 sm:top-5 sm:left-6 lg:left-10 z-40 inline-flex items-center gap-2 rounded-sm bg-white/92 backdrop-blur-sm border border-[#111111]/15 px-3.5 py-2 text-xs font-medium text-[#111111] shadow-[0_8px_20px_-10px_rgba(17,17,17,0.22)] hover:bg-white transition-colors whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to gallery</span>
            </motion.button>
          )}
        </AnimatePresence>

        {/* Persistent horizontal gallery anchor rail with whisper-soft underside cast shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-20 mx-auto w-full h-[3px] bg-gradient-to-b from-[#C9C9C7] via-[#E5E5E3] to-[#F3F3F1] shadow-[0_2px_6px_rgba(17,17,17,0.08)]"
        />

        {/* Interactive 3D Hanging Art Exhibition Stage */}
        <div
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="perspective-2000 relative z-10 flex-1 flex flex-col justify-start pb-12 sm:pb-16"
        >
          <div
            className={`mx-auto w-full max-w-[1440px] flex items-start justify-start lg:justify-center gap-7 sm:gap-9 xl:gap-11 px-6 sm:px-8 lg:px-10 no-scrollbar snap-x snap-mandatory ${
              isFocusMode ? 'overflow-visible' : 'overflow-x-auto lg:overflow-x-visible'
            }`}
            aria-label="Hanging art exhibition"
          >
            {HANGING_SLOTS.map((slot, index) => {
              const artwork = ARTWORKS.find((a) => a.id === slot.artworkId) ?? ARTWORKS[0];
              return (
                <HangingCanvasItem
                  key={slot.id}
                  slot={slot}
                  artwork={artwork}
                  index={index}
                  isHovered={hoveredId === slot.id}
                  anyHovered={hoveredId !== null}
                  focusedIndex={focusedIndex}
                  focusCenterOffsetX={focusCenterOffsetX}
                  focusScale={focusScale}
                  smoothPointerX={smoothPointerX}
                  smoothPointerY={smoothPointerY}
                  smoothSwipeVelocity={smoothSwipeVelocity}
                  scrollYProgress={scrollYProgress}
                  slotRef={(el) => {
                    slotElsRef.current[index] = el;
                  }}
                  onHoverStart={setHoveredId}
                  onHoverEnd={() => setHoveredId(null)}
                  onFocusClick={(idx) => handleFocusFrame(idx)}
                  onOpenDrawer={onSelectArtwork}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Headline block preserved intact below upper section */}
      <motion.div
        style={{ y: headlineY, opacity: headlineOpacity }}
        className="relative z-20 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 pb-10 pt-4 bg-[#FFFFFF]"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-t border-[#EAEAEA] pt-6">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.14em] uppercase text-[#666666] mb-2">
              Kampala Studio <span aria-hidden="true" className="mx-2 text-[#CCCCCC]">·</span> Hover or Tap Any Piece
            </p>
            <h1 className="font-display text-[clamp(2.3rem,4.6vw,4.1rem)] leading-[1.02] font-medium text-[#111111] [text-wrap:balance]">
              Make your walls{' '}
              <em className="italic font-normal text-[#111111]">brave.</em>
            </h1>
            <p className="mt-2.5 max-w-xl text-sm sm:text-base leading-relaxed text-[#666666]">
              Digitally crafted art printed on matte canvas and framed in solid wood — built to any size up to 300 × 180 cm. Pay only once you see it on your wall.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 shrink-0">
            <a
              href="#collection"
              className="inline-flex items-center gap-2 rounded-sm bg-[#111111] px-6 py-3 text-sm font-medium text-white hover:bg-[#2A2A2A] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore Gallery</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#custom"
              className="group inline-flex items-center gap-1.5 py-2.5 text-sm font-medium text-[#111111] border-b border-[#111111]/35 hover:border-[#111111] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Custom Sizes &amp; 3D Room</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-2.5 text-xs">
          <div>
            <span className="font-medium text-[#111111]">Fair Published Prices</span>
            <span className="block text-[#666666] font-mono tabular-nums mt-0.5">
              UGX 35,000 – 2,000,000
            </span>
          </div>
          <div>
            <span className="font-medium text-[#111111]">Any Custom Size</span>
            <span className="block text-[#666666] mt-0.5">Up to 300 × 180 cm, framed</span>
          </div>
          <div>
            <span className="font-medium text-[#111111]">Free Kampala Install</span>
            <span className="block text-[#666666] mt-0.5">On orders UGX 500,000+</span>
          </div>
          <div>
            <span className="font-medium text-[#111111]">Pay on Delivery</span>
            <span className="block text-[#666666] mt-0.5">Cash or MoMo at your door</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
