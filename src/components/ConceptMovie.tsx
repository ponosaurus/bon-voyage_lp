import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { CONCEPT_CONTENT, EXTERNAL_CONFIG, IMAGE_ASSETS } from '../data/content';
import { OctagramIcon } from './ui/OctagramIcon';
import { Reveal } from './ui/Reveal';
import { SmartImage } from './ui/SmartImage';

export const ConceptMovie: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPendingNotice, setShowPendingNotice] = useState(false);
  const hasYoutubeId = EXTERNAL_CONFIG.youtubeVideoId.trim().length > 0;

  const handlePlayClick = () => {
    if (hasYoutubeId) {
      setIsPlaying(true);
    } else {
      setShowPendingNotice(true);
    }
  };

  return (
    <section
      id="concept"
      className="scroll-mt-16 py-20 sm:py-28 bg-aged border-b border-hairline-strong"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Part 1: Card-less Magazine Manifesto Spread */}
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end gap-3 sm:gap-6 mb-5">
            <span
              className="font-display italic font-bold text-6xl sm:text-8xl lg:text-[116px] leading-[0.78] text-brass/45 select-none"
              aria-hidden="true"
            >
              01
            </span>
            <div className="pb-1">
              <div className="inline-flex items-center gap-2.5">
                <OctagramIcon size={14} className="text-crimson" filled />
                <span className="font-mono text-xs sm:text-[13px] font-bold tracking-[0.22em] text-crimson uppercase">
                  {CONCEPT_CONTENT.code}
                </span>
                <span className="w-10 sm:w-16 h-px bg-brass/75 inline-block" aria-hidden="true" />
              </div>
              <p className="font-display italic text-base sm:text-lg text-amber mt-1">
                Beyond Five Nights &amp; Six Days — Fieldwork Chronicle
              </p>
            </div>
          </div>

          {/* Massive Manifesto Headline */}
          <h2 className="font-mincho text-[32px] sm:text-[52px] lg:text-[66px] font-extrabold leading-[1.15] tracking-tight text-ink max-w-4xl">
            旅を、<span className="text-crimson">5泊6日</span>で終わらせない。
          </h2>
        </Reveal>

        {/* Open Editorial Essay Layout (No Card Box!) */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Desktop Vertical Pull-Quote Column */}
          <Reveal delay={0.06} className="hidden lg:flex lg:col-span-3 items-start gap-5 pt-2">
            <div className="border-l-2 border-crimson pl-4 py-1">
              <p className="writing-vertical font-mincho text-lg font-bold tracking-[0.3em] text-ink/85 h-[230px] leading-loose">
                準備から出版までが、ひとつの旅。
              </p>
            </div>
            <span className="writing-vertical font-mono text-[10px] tracking-[0.25em] text-amber uppercase h-[210px]">
              PRE-TRIP // FIELDWORK // ZINE
            </span>
          </Reveal>

          {/* Spacious Book-Page Prose */}
          <Reveal delay={0.1} className="lg:col-span-9">
            <div className="space-y-5 text-[15px] sm:text-[17px] leading-[2.05] text-ink/90 max-w-3xl">
              {CONCEPT_CONTENT.leadParagraphs.map((paragraph, idx) => {
                const isLast = idx === CONCEPT_CONTENT.leadParagraphs.length - 1;
                return (
                  <p
                    key={idx}
                    className={
                      isLast
                        ? 'pt-5 mt-6 font-mincho text-xl sm:text-2xl font-extrabold leading-[1.6] text-crimson border-t-2 border-ink/20'
                        : ''
                    }
                  >
                    {paragraph}
                  </p>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Part 2: Frameless 3-Phase Architectural Timeline Strip */}
        <Reveal delay={0.14} className="mt-16 sm:mt-20">
          <div className="border-y-2 border-ink/80 py-8 sm:py-10 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x divide-hairline-strong">
            {CONCEPT_CONTENT.phases.map((phase, idx) => {
              const isCenter = idx === 1;
              return (
                <div
                  key={phase.code}
                  className={`relative flex flex-col justify-between ${
                    idx === 0 ? 'md:pr-8' : idx === 1 ? 'md:px-8' : 'md:pl-8'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-3 mb-3">
                    <span
                      className={`font-mono text-[11px] font-bold tracking-[0.18em] px-3 py-1 chamfer-sm ${
                        isCenter
                          ? 'bg-crimson text-parchment'
                          : 'bg-ink text-parchment'
                      }`}
                    >
                      {phase.code}
                    </span>
                    <span
                      className={`font-display italic font-bold text-4xl sm:text-5xl leading-none select-none ${
                        isCenter ? 'text-crimson/45' : 'text-brass/55'
                      }`}
                      aria-hidden="true"
                    >
                      0{idx + 1}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-mincho text-xl sm:text-2xl font-extrabold text-ink mb-2">
                      {phase.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] leading-[1.85] text-sepia">
                      {phase.summary}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Part 3: High-Contrast Cinema Mat Frame for Trailer */}
        <Reveal delay={0.16} className="mt-16 sm:mt-20">
          <div id="trailer" className="scroll-mt-24 max-w-4xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4">
              <div className="inline-flex items-center gap-2.5">
                <OctagramIcon size={14} className="text-crimson" filled />
                <span className="font-mono text-xs font-bold tracking-[0.22em] text-crimson uppercase">
                  {CONCEPT_CONTENT.trailerCode}
                </span>
              </div>
              <h3 className="font-mincho text-xl sm:text-2xl font-extrabold text-ink">
                {CONCEPT_CONTENT.trailerHeading}
              </h3>
            </div>

            {/* Bold Ink-Framed Theatre Box */}
            <div className="border-2 border-ink bg-parchment p-2 sm:p-3 shadow-[8px_8px_0px_rgba(42,33,28,0.16)]">
              {hasYoutubeId && isPlaying ? (
                <div className="relative w-full aspect-video bg-ink">
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src={`https://www.youtube-nocookie.com/embed/${EXTERNAL_CONFIG.youtubeVideoId}?autoplay=1&rel=0`}
                    title={CONCEPT_CONTENT.trailerHeading}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="relative w-full aspect-video overflow-hidden group">
                  <SmartImage
                    asset={IMAGE_ASSETS.movieThumb}
                    aspectClass="aspect-video"
                    variant="framed"
                    className="!border-0 !p-0 h-full"
                  />

                  <button
                    type="button"
                    onClick={handlePlayClick}
                    aria-label={`${CONCEPT_CONTENT.trailerHeading}を再生`}
                    className="absolute inset-0 z-20 flex items-end justify-end bg-ink/10 hover:bg-ink/25 transition-colors duration-300 cursor-pointer p-3 sm:p-5"
                  >
                    <div className="inline-flex items-center gap-2.5 px-4 sm:px-6 py-2.5 sm:py-3 min-h-[44px] sm:min-h-[50px] bg-crimson text-parchment border border-parchment/40 group-hover:bg-ink transition-colors duration-300 shadow-[4px_4px_0px_rgba(42,33,28,0.35)]">
                      <Play size={16} strokeWidth={1.5} className="shrink-0 fill-current" />
                      <span className="font-mono text-[11px] sm:text-xs font-bold tracking-[0.16em]">
                        {hasYoutubeId ? 'PLAY TRAILER (01:00)' : 'TRAILER PREVIEW (60 SEC)'}
                      </span>
                    </div>
                  </button>
                </div>
              )}

              {!hasYoutubeId && showPendingNotice && (
                <div className="mt-2.5 px-4 py-2.5 border border-amber/50 bg-aged flex items-center justify-between gap-3">
                  <p className="text-xs sm:text-sm text-ink">
                    {CONCEPT_CONTENT.trailerFallbackNote}
                  </p>
                  <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-amber uppercase shrink-0">
                    COMING SOON
                  </span>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
