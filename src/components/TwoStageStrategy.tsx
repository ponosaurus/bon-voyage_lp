import React from 'react';
import { STRATEGY_CONTENT } from '../data/content';
import { OctagramIcon } from './ui/OctagramIcon';
import { Reveal } from './ui/Reveal';
import { SectionHeader } from './ui/SectionHeader';
import { SmartImage } from './ui/SmartImage';

export const TwoStageStrategy: React.FC = () => {
  const { firstHalf, secondHalf } = STRATEGY_CONTENT;

  return (
    <section id="strategy" className="scroll-mt-16 pt-20 sm:pt-28 bg-parchment border-b border-hairline-strong">
      {/* Intro Header */}
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            code={STRATEGY_CONTENT.code}
            chapterNum="03"
            heading={STRATEGY_CONTENT.heading}
            intro={STRATEGY_CONTENT.intro}
            accent="amber"
          />
        </Reveal>
      </div>

      {/* Full-Bleed Split Diptych: Left Parchment (Calm Sugar Feast) vs Right Warm Kraft (Bazaar Reopening!) */}
      <div className="relative border-t-2 border-ink">
        {/* Desktop Center Turning-Point Axis Stamp */}
        <div
          className="hidden lg:flex flex-col items-center justify-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 bg-ink text-parchment px-3.5 py-4 border-2 border-brass shadow-[6px_6px_0px_rgba(42,33,28,0.2)]"
          aria-hidden="true"
        >
          <OctagramIcon size={16} className="text-brass mb-2" filled />
          <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-brass">
            03.12 FRI
          </span>
          <span className="writing-vertical font-mincho text-xs font-bold tracking-[0.28em] text-parchment py-2">
            市場一斉再開
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* LEFT PANEL: First Half — Sugar Feast on Light Parchment */}
          <div className="bg-parchment amber-lattice-subtle px-5 sm:px-10 lg:px-12 xl:px-16 py-12 sm:py-16 lg:border-r border-hairline-strong">
            <Reveal className="max-w-[520px] mx-auto lg:ml-auto lg:mr-4 flex flex-col justify-between h-full">
              <div>
                {/* Giant Stage Title & Date */}
                <div className="flex items-end justify-between gap-4 pb-4 mb-6 border-b border-hairline-strong">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mincho text-4xl sm:text-5xl font-extrabold text-amber leading-none">
                      前半
                    </span>
                    <div>
                      <span className="block font-mono text-xs font-bold tracking-[0.16em] text-ink">
                        03.09 TUE — 03.11 THU
                      </span>
                      <span className="block font-mono text-[11px] text-sepia mt-0.5">
                        {firstHalf.badge}
                      </span>
                    </div>
                  </div>

                  <span className="font-mono text-[11px] font-bold px-3 py-1 border border-amber/60 bg-parchment text-amber shrink-0">
                    {firstHalf.bazaarState}
                  </span>
                </div>

                {/* Huge Frameless Transparent Cutout Illustration */}
                <SmartImage
                  asset={firstHalf.image}
                  aspectClass="aspect-[5/4]"
                  variant="cutout"
                  backdrop="medallion"
                  className="mb-5 sm:mb-6"
                  imgClassName="scale-[1.2] sm:scale-[1.24]"
                />

                <h3 className="font-mincho text-2xl sm:text-[28px] font-extrabold leading-[1.35] text-ink">
                  {firstHalf.title}
                </h3>

                <p className="mt-4 text-sm sm:text-base leading-[1.95] text-sepia">
                  {firstHalf.body}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-hairline flex items-center justify-between font-mono text-xs font-bold text-amber">
                <span>STAGE 01 // INPUT &amp; DIPLOMACY</span>
                <span>DAY 01 — 03</span>
              </div>
            </Reveal>
          </div>

          {/* Mobile-only Turning Point Band */}
          <div className="lg:hidden bg-ink text-parchment px-5 py-3 flex items-center justify-center gap-3 border-y border-brass">
            <OctagramIcon size={14} className="text-brass" filled />
            <span className="font-mono text-xs font-bold tracking-[0.18em] text-brass">
              03.12 FRI
            </span>
            <span className="font-mincho text-sm font-bold tracking-[0.16em]">
              連休明け・大型バザール一斉再開
            </span>
          </div>

          {/* RIGHT PANEL: Second Half — Bazaar Battle on Deeper Warm Kraft */}
          <div className="bg-kraft kraft-ruled-grid px-5 sm:px-10 lg:px-12 xl:px-16 py-12 sm:py-16">
            <Reveal delay={0.1} className="max-w-[520px] mx-auto lg:mr-auto lg:ml-4 flex flex-col justify-between h-full">
              <div>
                {/* Giant Stage Title & Date */}
                <div className="flex items-end justify-between gap-4 pb-4 mb-6 border-b border-ink/30">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mincho text-4xl sm:text-5xl font-extrabold text-crimson leading-none">
                      後半
                    </span>
                    <div>
                      <span className="block font-mono text-xs font-bold tracking-[0.16em] text-ink">
                        03.12 FRI — 03.13 SAT
                      </span>
                      <span className="block font-mono text-[11px] font-bold text-crimson mt-0.5">
                        {secondHalf.badge}
                      </span>
                    </div>
                  </div>

                  <span className="font-mono text-[11px] font-bold px-3 py-1 bg-crimson text-parchment shrink-0 chamfer-sm">
                    {secondHalf.bazaarState}
                  </span>
                </div>

                {/* Huge Frameless Transparent Cutout Illustration */}
                <SmartImage
                  asset={secondHalf.image}
                  aspectClass="aspect-[5/4]"
                  variant="cutout"
                  backdrop="compass"
                  className="mb-5 sm:mb-6"
                  imgClassName="scale-[1.16] sm:scale-[1.2]"
                />

                <h3 className="font-mincho text-2xl sm:text-[28px] font-extrabold leading-[1.35] text-ink">
                  {secondHalf.title}
                </h3>

                <p className="mt-4 text-sm sm:text-base leading-[1.95] text-ink/85">
                  {secondHalf.body}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-ink/25 flex items-center justify-between font-mono text-xs font-bold text-crimson">
                <span>STAGE 02 // ACTION &amp; VERIFICATION</span>
                <span>DAY 04 — 05</span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
