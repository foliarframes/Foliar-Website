import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  RotateCcw,
  ShoppingBag,
  Upload,
} from 'lucide-react';
import {
  ARTWORKS,
  FRAME_COLOR_SWATCHES,
  ROOM_SPACES,
  WALL_TONE_SWATCHES,
  type Artwork,
  type FrameColorSwatch,
  type RoomSpaceId,
  type WallToneSwatch,
} from '../data/catalog';
import {
  applyFinishMultiplier,
  buildWhatsAppMockupUrl,
  estimateBasePriceUgx,
  FINISH_OPTIONS,
  formatUgx,
  MAX_HEIGHT_CM,
  MAX_WIDTH_CM,
  MIN_SIDE_CM,
  normalizeDimensions,
  type FinishId,
} from '../utils/pricing';

interface CustomEstimatorSectionProps {
  widthCm: number;
  heightCm: number;
  finish: FinishId;
  previewArtwork: Artwork;
  onWidthChange: (w: number) => void;
  onHeightChange: (h: number) => void;
  onFinishChange: (f: FinishId) => void;
  onPreviewArtworkChange: (art: Artwork) => void;
  onAddCustomToCart: (art: Artwork, widthCm: number, heightCm: number, finish: FinishId) => void;
}

type AnglePresetId = 'front' | 'left' | 'right' | 'low';

const ANGLE_PRESETS: { id: AnglePresetId; label: string; yaw: number; pitch: number; scale: number }[] = [
  { id: 'front', label: 'Front', yaw: 0, pitch: 0, scale: 1 },
  { id: 'left', label: 'Left 3/4', yaw: 11, pitch: 2, scale: 1.15 },
  { id: 'right', label: 'Right 3/4', yaw: -11, pitch: 2, scale: 1.15 },
  { id: 'low', label: 'Gallery Eye', yaw: 4, pitch: 5, scale: 1.14 },
];

const PRESET_BUTTONS: { label: string; w: number; h: number }[] = [
  { label: '40 × 60', w: 40, h: 60 },
  { label: '60 × 80', w: 60, h: 80 },
  { label: '80 × 80', w: 80, h: 80 },
  { label: '80 × 120', w: 80, h: 120 },
  { label: '180 × 120', w: 180, h: 120 },
  { label: '240 × 150', w: 240, h: 150 },
];

export function CustomEstimatorSection({
  widthCm,
  heightCm,
  finish,
  previewArtwork,
  onWidthChange,
  onHeightChange,
  onFinishChange,
  onPreviewArtworkChange,
  onAddCustomToCart,
}: CustomEstimatorSectionProps) {
  const artInputRef = useRef<HTMLInputElement>(null);
  const wallInputRef = useRef<HTMLInputElement>(null);

  const [spaceId, setSpaceId] = useState<RoomSpaceId>('living');
  const [customWallUrl, setCustomWallUrl] = useState<string | null>(null);
  const [uploadedArtUrl, setUploadedArtUrl] = useState<string | null>(null);
  const [uploadedArtName, setUploadedArtName] = useState<string>('');

  const [anglePreset, setAnglePreset] = useState<AnglePresetId>('front');
  const [yaw, setYaw] = useState(0);
  const [pitch, setPitch] = useState(0);
  const [stageScale, setStageScale] = useState(1);
  const dragOriginRef = useRef<{ x: number; y: number; yaw: number; pitch: number } | null>(null);

  const [frameColor, setFrameColor] = useState<FrameColorSwatch>(FRAME_COLOR_SWATCHES[0]);
  const [wallTone, setWallTone] = useState<WallToneSwatch>(WALL_TONE_SWATCHES[0]);

  const norm = normalizeDimensions(widthCm, heightCm);
  const estimate = estimateBasePriceUgx(norm.widthCm, norm.heightCm);
  const finalPrice = applyFinishMultiplier(estimate.basePriceUgx, finish);

  const activeSpace =
    spaceId === 'custom-wall'
      ? {
          id: 'custom-wall' as const,
          label: 'Your Wall',
          image: customWallUrl ?? ROOM_SPACES[0].image,
          wallWidthCm: 380,
          anchorBottomPct: 38,
          maxArtHeightPct: 48,
          description: 'Your uploaded room photo.',
        }
      : ROOM_SPACES.find((s) => s.id === spaceId) ?? ROOM_SPACES[0];

  const artWidthPct = (norm.widthCm / activeSpace.wallWidthCm) * 100;
  const artHeightPct = (norm.heightCm / 260) * 100;

  const activeArtSrc = uploadedArtUrl ?? previewArtwork.image;
  const activeArtTitle = uploadedArtUrl
    ? `Custom Print — ${uploadedArtName || 'Uploaded Photo'}`
    : previewArtwork.title;

  const applyAngle = (preset: (typeof ANGLE_PRESETS)[number]) => {
    setAnglePreset(preset.id);
    setYaw(preset.yaw);
    setPitch(preset.pitch);
    setStageScale(preset.scale);
  };

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    dragOriginRef.current = { x: e.clientX, y: e.clientY, yaw, pitch };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const origin = dragOriginRef.current;
    if (!origin) return;
    const dx = e.clientX - origin.x;
    const dy = e.clientY - origin.y;
    setYaw(Math.max(-18, Math.min(18, origin.yaw + dx * 0.08)));
    setPitch(Math.max(-8, Math.min(10, origin.pitch - dy * 0.05)));
  };

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    dragOriginRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleArtFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedArtUrl(reader.result);
        setUploadedArtName(file.name.replace(/\.[^.]+$/, ''));
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleWallFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCustomWallUrl(reader.result);
        setSpaceId('custom-wall');
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleAddClick = () => {
    if (uploadedArtUrl) {
      const customArtworkObj: Artwork = {
        id: `upload-${Date.now()}`,
        title: activeArtTitle,
        collection: 'Foliar Studio',
        subtitle: 'Custom uploaded picture framed to order',
        description: 'Customer uploaded picture printed on matte canvas and wood-framed in Kampala.',
        bestFor: activeSpace.label,
        image: uploadedArtUrl,
        imagePosition: '50% 50%',
        defaultSizeId: '80x80',
        orientation:
          norm.widthCm > norm.heightCm ? 'landscape' : norm.widthCm < norm.heightCm ? 'portrait' : 'square',
      };
      onAddCustomToCart(customArtworkObj, norm.widthCm, norm.heightCm, finish);
      return;
    }
    onAddCustomToCart(previewArtwork, norm.widthCm, norm.heightCm, finish);
  };

  const shadowOffsetX = Math.round(-yaw * 0.9 + 8);
  const shadowOffsetY = Math.round(pitch * 1.1 + 14);
  const effectiveScale = Math.max(stageScale, 1 + (Math.abs(yaw) + Math.abs(pitch)) * 0.015);

  return (
    <section
      id="custom"
      className="relative z-10 bg-[#FFFFFF] border-t border-[#EAEAEA] text-[#111111] py-14 lg:py-16 scroll-mt-16"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-6">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.14em] uppercase text-[#666666]">
              Custom Sizes · Interactive 3D Room Studio
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl text-[#111111] [text-wrap:balance]">
              See it on the wall{' '}
              <em className="italic font-normal text-[#666666]">before you pay.</em>
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#666666]">
              Upload any picture or your own wall photo. Orbit real rooms in 3D, test frame woods and wall tones, and get an instant UGX quote.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <input
              ref={artInputRef}
              type="file"
              accept="image/*"
              onChange={handleArtFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => artInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-sm bg-[#111111] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#2A2A2A] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{uploadedArtUrl ? 'Change Picture' : 'Upload Picture'}</span>
            </button>

            <input
              ref={wallInputRef}
              type="file"
              accept="image/*"
              onChange={handleWallFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => wallInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-sm border border-[#111111]/25 bg-[#F8F8F8] px-4 py-2.5 text-xs font-medium text-[#111111] hover:border-[#111111] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{customWallUrl ? 'Change My Wall' : 'Upload My Wall'}</span>
            </button>
          </div>
        </div>

        {/* Room & 3D Angle Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div
            role="tablist"
            aria-label="Choose room space"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F8F8F8] border border-[#EAEAEA] rounded-sm"
          >
            {ROOM_SPACES.map((space) => {
              const active = spaceId === space.id;
              return (
                <button
                  key={space.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSpaceId(space.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#111111] text-white'
                      : 'text-[#666666] hover:text-[#111111]'
                  }`}
                >
                  {space.label}
                </button>
              );
            })}
            {customWallUrl && (
              <button
                role="tab"
                type="button"
                aria-selected={spaceId === 'custom-wall'}
                onClick={() => setSpaceId('custom-wall')}
                className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                  spaceId === 'custom-wall'
                    ? 'bg-[#111111] text-white'
                    : 'text-[#666666] hover:text-[#111111]'
                }`}
              >
                Your Wall
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {ANGLE_PRESETS.map((preset) => {
              const active = anglePreset === preset.id && Math.abs(yaw - preset.yaw) < 1;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyAngle(preset)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#111111] border-[#111111] text-white'
                      : 'bg-[#F8F8F8] border-[#EAEAEA] text-[#666666] hover:border-[#111111]/40 hover:text-[#111111]'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => applyAngle(ANGLE_PRESETS[0])}
              aria-label="Reset 3D camera angle"
              className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[#EAEAEA] bg-[#F8F8F8] text-[#666666] hover:text-[#111111] hover:border-[#111111]/40 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Crisp White Gallery Framed 3D Room Viewport */}
          <div className="lg:col-span-8 flex flex-col bg-[#F8F8F8] border border-[#EAEAEA] overflow-hidden shadow-[0_24px_60px_-34px_rgba(17,17,17,0.18)]">
            <div
              data-testid="room-3d-stage"
              onPointerDown={handleStagePointerDown}
              onPointerMove={handleStagePointerMove}
              onPointerUp={handleStagePointerUp}
              onPointerCancel={handleStagePointerUp}
              className="relative flex-1 min-h-[300px] sm:min-h-[430px] w-full overflow-hidden bg-[#F2F2F2] perspective-1600 cursor-grab active:cursor-grabbing select-none"
            >
              <motion.div
                animate={{ rotateY: yaw, rotateX: pitch, scale: effectiveScale }}
                transition={{ type: 'spring', stiffness: 180, damping: 26, mass: 0.6 }}
                className="preserve-3d relative h-full w-full will-change-transform"
              >
                <img
                  src={activeSpace.image}
                  alt={`${activeSpace.label} interior room mockup`}
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="h-full w-full object-cover object-center pointer-events-none"
                />

                {/* Solid Wall Mood Tint Layer */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 mix-blend-multiply transition-colors duration-300"
                  style={{ backgroundColor: wallTone.overlayTint }}
                />

                {/* Extruded 3D Canvas Artwork dead-centered on the blank wall */}
                <div
                  className="absolute left-1/2 transition-all duration-300 ease-out preserve-3d pointer-events-none"
                  style={{
                    bottom: `${activeSpace.anchorBottomPct}%`,
                    width: `${artWidthPct}%`,
                    height: `${artHeightPct}%`,
                    maxHeight: `${activeSpace.maxArtHeightPct}%`,
                    maxWidth: '72%',
                    transform: 'translate(-50%, 0) translateZ(26px)',
                  }}
                >
                  <div
                    className="relative h-full w-full transition-all duration-200"
                    style={{
                      padding: finish === 'rolled' ? '0px' : finish === 'gallery' ? '8px' : '5px',
                      backgroundColor: finish === 'rolled' ? 'transparent' : frameColor.frameHex,
                      boxShadow: `${shadowOffsetX}px ${shadowOffsetY}px 30px -6px rgba(17,17,17,0.42), ${yaw >= 0 ? -4 : 4}px 2px 0 0 ${finish === 'rolled' ? 'transparent' : frameColor.sideHex}`,
                    }}
                  >
                    <div className="relative h-full w-full overflow-hidden bg-[#F2F2F2]">
                      <img
                        src={activeArtSrc}
                        alt={`${activeArtTitle} framed on ${activeSpace.label} wall`}
                        referrerPolicy="no-referrer"
                        draggable={false}
                        style={
                          uploadedArtUrl
                            ? { objectPosition: '50% 50%' }
                            : {
                                objectPosition: previewArtwork.previewOrigin ?? previewArtwork.imagePosition,
                                transformOrigin: previewArtwork.previewOrigin ?? '50% 50%',
                                transform: `scale(${previewArtwork.previewScale ?? 1})`,
                              }
                        }
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>

              <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2 text-[11px] font-mono tabular-nums text-[#111111] bg-white/88 backdrop-blur-sm border border-[#EAEAEA] px-2.5 py-1 rounded-sm">
                <span>{activeSpace.label}</span>
                <span aria-hidden="true" className="text-[#CCCCCC]">·</span>
                <span>Drag 3D</span>
              </div>
              <div
                data-testid="estimator-dimensions-label"
                className="pointer-events-none absolute top-3 right-3 text-[11px] font-mono tabular-nums text-[#111111] bg-white/88 backdrop-blur-sm border border-[#EAEAEA] px-2.5 py-1 rounded-sm"
              >
                {norm.widthCm} × {norm.heightCm} cm
              </div>
            </div>

            {/* Artwork & Solid Swatches Rail */}
            <div className="border-t border-[#EAEAEA] bg-[#FFFFFF] px-4 py-3.5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                <span className="text-xs font-medium text-[#666666] whitespace-nowrap mr-1">
                  Art:
                </span>
                {ARTWORKS.map((art) => {
                  const selected = !uploadedArtUrl && art.id === previewArtwork.id;
                  return (
                    <button
                      key={art.id}
                      type="button"
                      onClick={() => {
                        setUploadedArtUrl(null);
                        onPreviewArtworkChange(art);
                      }}
                      aria-label={`Preview ${art.title}`}
                      className={`h-9 w-9 overflow-hidden rounded-sm transition-all cursor-pointer shrink-0 border ${
                        selected
                          ? 'ring-2 ring-[#111111] border-[#111111] opacity-100'
                          : 'border-[#EAEAEA] opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={art.image}
                        alt={art.title}
                        referrerPolicy="no-referrer"
                        style={{
                          objectPosition: art.previewOrigin ?? art.imagePosition,
                          transformOrigin: art.previewOrigin ?? '50% 50%',
                          transform: `scale(${art.previewScale ?? 1})`,
                        }}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  );
                })}
                {uploadedArtUrl && (
                  <button
                    type="button"
                    onClick={() => setUploadedArtUrl(null)}
                    className="ml-1 px-2.5 py-1.5 text-[11px] font-medium text-[#666666] border border-[#EAEAEA] bg-[#F8F8F8] rounded-sm hover:text-[#111111] whitespace-nowrap cursor-pointer"
                  >
                    Clear Upload
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-[#666666] mr-1">Frame:</span>
                  {FRAME_COLOR_SWATCHES.map((sw) => {
                    const active = frameColor.id === sw.id;
                    return (
                      <button
                        key={sw.id}
                        type="button"
                        onClick={() => setFrameColor(sw)}
                        title={sw.label}
                        aria-label={`Frame color ${sw.label}`}
                        className={`h-5 w-5 rounded-full border cursor-pointer transition-transform ${sw.borderClass} ${
                          active ? 'ring-2 ring-[#111111] ring-offset-2 ring-offset-white scale-105' : 'border-black/15 hover:scale-105'
                        }`}
                      />
                    );
                  })}
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-[#666666] mr-1">Wall tone:</span>
                  {WALL_TONE_SWATCHES.map((sw) => {
                    const active = wallTone.id === sw.id;
                    return (
                      <button
                        key={sw.id}
                        type="button"
                        onClick={() => setWallTone(sw)}
                        title={sw.label}
                        aria-label={`Wall tone ${sw.label}`}
                        style={{ backgroundColor: sw.swatchHex }}
                        className={`h-5 w-5 rounded-full border cursor-pointer transition-transform ${
                          active ? 'ring-2 ring-[#111111] ring-offset-2 ring-offset-white scale-105' : 'border-black/15 hover:scale-105'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Minimal All-White Pricing & Dimension Console */}
          <div className="lg:col-span-4 flex flex-col justify-between bg-[#F8F8F8] border border-[#EAEAEA] p-5 sm:p-6 space-y-5">
            <div className="space-y-4">
              <div>
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#666666] mb-2.5">
                  Standard Sizes (cm)
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {PRESET_BUTTONS.map((p) => {
                    const active = norm.widthCm === p.w && norm.heightCm === p.h;
                    return (
                      <button
                        key={p.label}
                        type="button"
                        onClick={() => {
                          onWidthChange(p.w);
                          onHeightChange(p.h);
                        }}
                        className={`py-2 px-2 font-mono text-xs tabular-nums rounded-sm border transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'border-[#111111] bg-[#111111] text-white'
                            : 'border-[#EAEAEA] bg-[#FFFFFF] text-[#111111] hover:border-[#111111]/45'
                        }`}
                      >
                        {p.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3 border-t border-[#EAEAEA] pt-4">
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <label htmlFor="custom-width" className="text-[#111111] font-medium">
                      Width
                    </label>
                    <span className="font-mono tabular-nums text-[#111111]">{widthCm} cm</span>
                  </div>
                  <input
                    id="custom-width"
                    type="range"
                    min={MIN_SIDE_CM}
                    max={MAX_WIDTH_CM}
                    step={5}
                    value={widthCm}
                    onChange={(e) => onWidthChange(Number(e.target.value))}
                    className="studio-slider w-full"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <label htmlFor="custom-height" className="text-[#111111] font-medium">
                      Height (max 180 cm)
                    </label>
                    <span className="font-mono tabular-nums text-[#111111]">{heightCm} cm</span>
                  </div>
                  <input
                    id="custom-height"
                    type="range"
                    min={MIN_SIDE_CM}
                    max={MAX_HEIGHT_CM}
                    step={5}
                    value={Math.min(heightCm, MAX_HEIGHT_CM)}
                    onChange={(e) => onHeightChange(Number(e.target.value))}
                    className="studio-slider w-full"
                  />
                </div>
              </div>

              <div className="border-t border-[#EAEAEA] pt-4">
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#666666] mb-2">
                  Finish
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {FINISH_OPTIONS.map((opt) => {
                    const active = finish === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onFinishChange(opt.id)}
                        className={`flex flex-col items-start p-2 rounded-sm border text-left transition-colors cursor-pointer ${
                          active
                            ? 'border-[#111111] bg-[#111111] text-white'
                            : 'border-[#EAEAEA] bg-[#FFFFFF] text-[#111111] hover:border-[#111111]/45'
                        }`}
                      >
                        <span className="text-xs font-medium whitespace-nowrap">
                          {opt.name.replace('Foliar ', '')}
                        </span>
                        <span className="font-mono text-[11px] tabular-nums opacity-75 mt-0.5">
                          {opt.badgeText}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="border-t border-[#EAEAEA] pt-4 space-y-3">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-[#666666]">
                    {estimate.tier} · {estimate.isExactOfficial ? 'Official rate' : 'Custom estimate'}
                  </p>
                  <p
                    data-testid="estimator-price"
                    className="mt-0.5 font-mono text-2xl tabular-nums text-[#111111] font-medium"
                  >
                    {formatUgx(finalPrice)}
                  </p>
                </div>
                {finalPrice >= 500_000 && (
                  <p className="inline-flex items-center gap-1 text-xs font-medium text-[#0B7F75] text-right">
                    <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Free Kampala install</span>
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={handleAddClick}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#111111] px-5 py-3 text-sm font-medium text-white hover:bg-[#2A2A2A] transition-colors cursor-pointer"
                >
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  <span>{uploadedArtUrl ? 'Add Uploaded Print to Cart' : 'Add Custom Piece to Cart'}</span>
                </button>
                <a
                  href={buildWhatsAppMockupUrl({
                    widthCm: norm.widthCm,
                    heightCm: norm.heightCm,
                    finish,
                    estimatedPriceUgx: finalPrice,
                    artworkTitle: `${activeArtTitle} (${frameColor.label}, ${activeSpace.label})`,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-[#111111]/25 bg-[#FFFFFF] px-5 py-3 text-sm font-medium text-[#111111] hover:border-[#111111] transition-colors"
                >
                  <span>Send Mockup on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
