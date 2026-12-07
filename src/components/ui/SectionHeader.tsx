import React from 'react';
import { OctagramIcon } from './OctagramIcon';

interface SectionHeaderProps {
  code: string;
  chapterNum?: string;
  heading: string;
  intro?: string;
  align?: 'left' | 'center';
  accent?: 'crimson' | 'amber' | 'brass';
}

const CODE_COLOR = {
  crimson: 'text-crimson',
  amber: 'text-amber',
  brass: 'text-brass',
} as const;

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  code,
  chapterNum,
  heading,
  intro,
  align = 'left',
  accent = 'crimson',
}) => {
  const isCenter = align === 'center';

  return (
    <div
      className={`relative mb-12 sm:mb-16 ${
        isCenter ? 'text-center mx-auto max-w-4xl' : 'max-w-4xl'
      }`}
    >
      <div
        className={`flex items-end gap-4 sm:gap-6 mb-3 ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        {chapterNum && (
          <span
            className="font-display italic font-bold text-5xl sm:text-7xl lg:text-[88px] leading-[0.82] text-brass/40 select-none"
            aria-hidden="true"
          >
            {chapterNum}
          </span>
        )}
        <div className="pb-1">
          <div className="inline-flex items-center gap-2.5">
            <OctagramIcon size={14} className="text-crimson" filled />
            <span
              className={`font-mono text-xs sm:text-[13px] font-bold tracking-[0.22em] uppercase ${CODE_COLOR[accent]}`}
            >
              {code}
            </span>
            <span className="w-8 sm:w-14 h-px bg-brass/70 inline-block" aria-hidden="true" />
          </div>
        </div>
      </div>

      <h2 className="font-mincho text-[30px] sm:text-[44px] lg:text-[56px] font-extrabold leading-[1.18] tracking-tight text-ink">
        {heading}
      </h2>

      {intro && (
        <p
          className={`mt-5 sm:mt-6 text-sm sm:text-base leading-[1.95] text-sepia ${
            isCenter ? 'max-w-2xl mx-auto' : 'max-w-2xl'
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  );
};
