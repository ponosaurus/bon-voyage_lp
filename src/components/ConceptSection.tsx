import React from 'react';
import { CONCEPT_CONTENT } from '../data/content';
import { OctagramIcon } from './ui/OctagramIcon';
import { Reveal } from './ui/Reveal';

export const ConceptSection: React.FC = () => {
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
              02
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
      </div>
    </section>
  );
};
