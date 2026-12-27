import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface TiltCanvasFrameProps {
  src: string;
  alt: string;
  objectPosition?: string;
  cropScale?: number;
  aspectClass?: string;
  className?: string;
  frameTone?: 'oak' | 'walnut' | 'gallery' | 'rolled';
  maxTilt?: number;
}

const FRAME_STYLES: Record<NonNullable<TiltCanvasFrameProps['frameTone']>, { border: string; depth: string }> = {
  oak: {
    border: 'p-[7px] bg-[#C8A67F]',
    depth: 'shadow-[0_22px_44px_-20px_rgba(17,17,17,0.28),4px_4px_0_0_#95734E]',
  },
  walnut: {
    border: 'p-[7px] bg-[#5A3E2B]',
    depth: 'shadow-[0_22px_44px_-20px_rgba(17,17,17,0.32),4px_4px_0_0_#3B271A]',
  },
  gallery: {
    border: 'p-[6px] bg-[#111111]',
    depth: 'shadow-[0_22px_46px_-20px_rgba(17,17,17,0.34),4px_4px_0_0_#000000]',
  },
  rolled: {
    border: 'p-0 bg-transparent',
    depth: 'shadow-[0_18px_36px_-18px_rgba(17,17,17,0.2)]',
  },
};

export function TiltCanvasFrame({
  src,
  alt,
  objectPosition = '50% 50%',
  cropScale = 1,
  aspectClass = 'aspect-[4/5]',
  className = '',
  frameTone = 'gallery',
  maxTilt = 7,
}: TiltCanvasFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [imgError, setImgError] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [maxTilt, -maxTilt]), {
    stiffness: 220,
    damping: 26,
    mass: 0.5,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-maxTilt, maxTilt]), {
    stiffness: 220,
    damping: 26,
    mass: 0.5,
  });

  const sheenX = useTransform(mouseX, [-0.5, 0.5], ['15%', '85%']);
  const sheenY = useTransform(mouseY, [-0.5, 0.5], ['15%', '85%']);
  const sheenOpacity = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
    sheenOpacity.set(0.18);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    sheenOpacity.set(0);
  };

  const frame = FRAME_STYLES[frameTone];

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`perspective-1600 ${className}`}
    >
      <motion.div
        style={{ rotateX, rotateY }}
        className={`preserve-3d relative will-change-transform transition-shadow duration-300 ${frame.border} ${frame.depth}`}
      >
        <div className={`relative w-full overflow-hidden bg-[#E7E0D7] ${aspectClass}`}>
          {!imgError ? (
            <img
              src={src}
              alt={alt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              style={{
                objectPosition,
                transform: `scale(${cropScale})`,
                transformOrigin: objectPosition,
              }}
              className="h-full w-full object-cover transition-transform duration-500 ease-out"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#E7E0D7] p-6 text-center">
              <span className="font-display text-lg text-[#5A5366]">{alt}</span>
            </div>
          )}

          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              opacity: sheenOpacity,
              background: useTransform(
                [sheenX, sheenY],
                ([x, y]) =>
                  `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,0.45), transparent 62%)`
              ),
            }}
          />
        </div>
      </motion.div>
    </div>
  );
}
