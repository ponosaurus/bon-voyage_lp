import React, { useEffect, useRef, useState } from 'react';
import type { ImageAssetSpec } from '../../data/content';
import { OctagramIcon } from './OctagramIcon';

interface SmartImageProps {
  asset: ImageAssetSpec;
  aspectClass?: string;
  /**
   * 'cutout': Frameless oversized mode for transparent-background illustrations (object-contain, no box fill).
   * 'framed': Classic editorial double-border plate for rectangular media.
   */
  variant?: 'cutout' | 'framed';
  /** Geometric brass linework drawn behind transparent cutout illustrations */
  backdrop?: 'arch' | 'medallion' | 'compass' | 'none';
  priority?: boolean;
  className?: string;
  /** Extra classes for the loaded <img> in cutout mode (e.g. scale) */
  imgClassName?: string;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  asset,
  aspectClass = 'aspect-[4/3]',
  variant = 'cutout',
  backdrop = 'medallion',
  priority = false,
  className = '',
  imgClassName = '',
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setHasError(false);
    setIsLoaded(false);
    const img = imgRef.current;
    if (img && img.complete) {
      if (img.naturalWidth > 0) {
        setIsLoaded(true);
      } else {
        setHasError(true);
      }
    }
  }, [asset.src]);

  const renderBackdropGeometry = () => {
    if (backdrop === 'none') return null;

    if (backdrop === 'arch') {
      return (
        <svg
          viewBox="0 0 400 500"
          className="pointer-events-none absolute inset-0 w-full h-full text-brass"
          fill="none"
          aria-hidden="true"
        >
          {/* Outer & inner Islamic pointed-arch architectural halo */}
          <path
            d="M 200,14 C 304,56 382,136 382,232 L 382,486 L 18,486 L 18,232 C 18,136 96,56 200,14 Z"
            stroke="#2A211C"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <path
            d="M 200,28 C 296,68 368,144 368,236 L 368,474 L 32,474 L 32,236 C 32,144 104,68 200,28 Z"
            stroke="currentColor"
            strokeOpacity="0.65"
            strokeWidth="1.2"
          />
          {/* Subtle geometric axis & octagram crown */}
          <line
            x1="200"
            y1="0"
            x2="200"
            y2="500"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeDasharray="4 4"
          />
          <line
            x1="24"
            y1="236"
            x2="376"
            y2="236"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeDasharray="4 4"
          />
          <rect
            x="166"
            y="166"
            width="68"
            height="68"
            stroke="currentColor"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
          <rect
            x="166"
            y="166"
            width="68"
            height="68"
            transform="rotate(45 200 200)"
            stroke="#8C1D18"
            strokeOpacity="0.25"
            strokeWidth="1"
          />
        </svg>
      );
    }

    if (backdrop === 'compass') {
      return (
        <svg
          viewBox="0 0 360 280"
          className="pointer-events-none absolute inset-0 m-auto w-[92%] h-[92%] text-brass"
          fill="none"
          aria-hidden="true"
        >
          <polygon
            points="180,14 334,140 180,266 26,140"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <polygon
            points="180,32 312,140 180,248 48,140"
            stroke="#8C1D18"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <rect
            x="84"
            y="44"
            width="192"
            height="192"
            stroke="#2A211C"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
          <line
            x1="12"
            y1="140"
            x2="348"
            y2="140"
            stroke="currentColor"
            strokeOpacity="0.25"
            strokeDasharray="3 4"
          />
          <line
            x1="180"
            y1="8"
            x2="180"
            y2="272"
            stroke="currentColor"
            strokeOpacity="0.25"
            strokeDasharray="3 4"
          />
        </svg>
      );
    }

    // Default 'medallion': Large Rub el Hizb octagram backdrop
    return (
      <svg
        viewBox="0 0 320 260"
        className="pointer-events-none absolute inset-0 m-auto w-[88%] h-[88%] text-brass"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="74"
          y="44"
          width="172"
          height="172"
          stroke="currentColor"
          strokeOpacity="0.38"
          strokeWidth="1"
        />
        <rect
          x="74"
          y="44"
          width="172"
          height="172"
          transform="rotate(45 160 130)"
          stroke="currentColor"
          strokeOpacity="0.38"
          strokeWidth="1"
        />
        <rect
          x="104"
          y="74"
          width="112"
          height="112"
          stroke="#8A4B22"
          strokeOpacity="0.24"
          strokeWidth="1"
        />
        <rect
          x="104"
          y="74"
          width="112"
          height="112"
          transform="rotate(45 160 130)"
          stroke="#8A4B22"
          strokeOpacity="0.24"
          strokeWidth="1"
        />
        <line
          x1="16"
          y1="130"
          x2="304"
          y2="130"
          stroke="#2A211C"
          strokeOpacity="0.14"
          strokeDasharray="3 4"
        />
        <line
          x1="160"
          y1="10"
          x2="160"
          y2="250"
          stroke="#2A211C"
          strokeOpacity="0.14"
          strokeDasharray="3 4"
        />
      </svg>
    );
  };

  // Mode 1: Frameless Cutout Illustration (No boxy borders, transparent background preserved!)
  if (variant === 'cutout') {
    return (
      <div className={`relative w-full select-none ${aspectClass} ${className}`}>
        {/* Subtle editorial crop / registration marks (tonbo) — shown only when backdrop is active or placeholder is visible */}
        {backdrop !== 'none' && (!isLoaded || hasError) && (
          <>
            <span
              className="pointer-events-none absolute top-0 left-0 w-3.5 h-3.5 border-t border-l border-brass/55"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute top-0 right-0 w-3.5 h-3.5 border-t border-r border-brass/55"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute bottom-0 left-0 w-3.5 h-3.5 border-b border-l border-brass/55"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute bottom-0 right-0 w-3.5 h-3.5 border-b border-r border-brass/55"
              aria-hidden="true"
            />
          </>
        )}

        {/* Geometric brass linework halo — only for draft placeholders; loaded 3D dioramas bring their own architecture */}
        {(!isLoaded || hasError) && renderBackdropGeometry()}

        {/* Actual Transparent Cutout Illustration (object-contain, generous scale, zero cropping) */}
        {!hasError && (
          <img
            ref={imgRef}
            src={asset.src}
            alt={asset.alt}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            onLoad={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            className={`relative z-10 w-full h-full object-contain drop-shadow-[0_22px_28px_rgba(42,33,28,0.16)] transition-opacity duration-500 ${imgClassName} ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* Airy Frameless Draft Stamp when illustration is not placed yet */}
        {(hasError || !isLoaded) && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-4 text-center">
            <div className="inline-flex items-center gap-1.5 border border-brass/60 bg-parchment/90 px-2.5 py-1 mb-2">
              <OctagramIcon size={11} className="text-crimson" filled />
              <span className="font-mono text-[10px] font-bold tracking-[0.18em] text-amber uppercase">
                {asset.ratioLabel}
              </span>
            </div>

            <code className="font-mono text-xs sm:text-[13px] font-bold tracking-wider text-ink bg-parchment/95 px-3 py-1 border-y border-hairline-strong">
              {asset.filename}
            </code>

            <p className="mt-2 max-w-[240px] text-[11px] leading-relaxed text-sepia">
              {asset.sceneHint}
            </p>
          </div>
        )}
      </div>
    );
  }

  // Mode 2: Framed Plate (Classic editorial double-border plate for rectangular media)
  return (
    <div
      className={`relative w-full border border-hairline-strong p-[3px] bg-parchment ${aspectClass} ${className}`}
    >
      <div className="relative w-full h-full border border-brass/45 overflow-hidden bg-aged">
        {!hasError && (
          <img
            ref={imgRef}
            src={asset.src}
            alt={asset.alt}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            onLoad={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
        {(hasError || !isLoaded) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-aged islamic-lattice-subtle p-4 text-center select-none">
            {renderBackdropGeometry()}
            <div className="relative z-10 flex flex-col items-center max-w-[280px]">
              <div className="inline-flex items-center gap-1.5 border border-brass/60 bg-parchment/95 px-2.5 py-0.5 mb-1.5">
                <OctagramIcon size={10} className="text-brass" />
                <span className="font-mono text-[10px] tracking-[0.16em] text-amber uppercase">
                  {asset.ratioLabel}
                </span>
              </div>
              <code className="font-mono text-xs font-bold tracking-wider text-ink bg-parchment/95 px-2.5 py-1 border border-hairline-strong mb-1.5">
                {asset.filename}
              </code>
              <p className="text-[11px] leading-snug text-sepia bg-aged/85 px-1.5">
                {asset.sceneHint}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
