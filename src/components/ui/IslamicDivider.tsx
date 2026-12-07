import React from 'react';
import { OctagramIcon } from './OctagramIcon';

interface IslamicDividerProps {
  variant?: 'ornate' | 'band' | 'subtle';
  accent?: 'brass' | 'amber' | 'crimson';
  className?: string;
}

const ACCENT_MAP = {
  brass: 'text-brass',
  amber: 'text-amber',
  crimson: 'text-crimson',
} as const;

/**
 * Sharp editorial section divider incorporating warm Islamic geometric motifs.
 */
export const IslamicDivider: React.FC<IslamicDividerProps> = ({
  variant = 'ornate',
  accent = 'brass',
  className = '',
}) => {
  const accentClass = ACCENT_MAP[accent];

  if (variant === 'band') {
    return (
      <div
        className={`w-full border-y border-hairline-strong bg-aged py-1.5 overflow-hidden select-none ${className}`}
        aria-hidden="true"
      >
        <div className="max-w-[1200px] mx-auto px-4 flex items-center justify-between gap-3 opacity-80">
          <svg
            className={`w-full h-3.5 ${accentClass}`}
            viewBox="0 0 1200 16"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <pattern
                id={`islamic-frieze-${accent}`}
                x="0"
                y="0"
                width="48"
                height="16"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M0 8 H16 L24 1 L32 8 H48 M16 8 L24 15 L32 8"
                  stroke="currentColor"
                  strokeWidth="0.9"
                />
                <rect
                  x="22.2"
                  y="6.2"
                  width="3.6"
                  height="3.6"
                  transform="rotate(45 24 8)"
                  fill="currentColor"
                />
                <rect x="0" y="7" width="2" height="2" fill="currentColor" opacity="0.45" />
              </pattern>
            </defs>
            <rect width="1200" height="16" fill={`url(#islamic-frieze-${accent})`} />
          </svg>
        </div>
      </div>
    );
  }

  if (variant === 'subtle') {
    return (
      <div className={`w-full flex items-center gap-3 ${className}`} aria-hidden="true">
        <div className="h-px flex-1 bg-hairline" />
        <OctagramIcon size={12} className={accentClass} innerDot={false} />
        <div className="h-px flex-1 bg-hairline" />
      </div>
    );
  }

  return (
    <div
      className={`max-w-[1200px] mx-auto px-5 sm:px-8 flex items-center gap-4 ${className}`}
      aria-hidden="true"
    >
      <div className="flex-1 flex flex-col gap-[3px]">
        <div className="h-px w-full bg-hairline" />
        <div className="h-px w-full bg-brass/35" />
      </div>
      <div className="flex items-center gap-2.5 px-1">
        <span className="w-1.5 h-1.5 rotate-45 border border-brass/75 inline-block" />
        <OctagramIcon size={18} className={accentClass} filled />
        <span className="w-1.5 h-1.5 rotate-45 border border-brass/75 inline-block" />
      </div>
      <div className="flex-1 flex flex-col gap-[3px]">
        <div className="h-px w-full bg-hairline" />
        <div className="h-px w-full bg-brass/35" />
      </div>
    </div>
  );
};
