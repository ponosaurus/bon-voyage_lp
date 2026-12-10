import React from 'react';
import { PILLARS_CONTENT } from '../data/content';
import { OctagramIcon } from './ui/OctagramIcon';
import { Reveal } from './ui/Reveal';
import { SmartImage } from './ui/SmartImage';

export const FourPillars: React.FC = () => {
  const { welcomeBanner, items } = PILLARS_CONTENT;

  return (
    <section id="pillars" className="scroll-mt-16 py-20 sm:py-28 bg-parchment">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Bold Magazine Feature Header */}
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b-2 border-ink">
            <div>
              <div className="inline-flex items-center gap-2.5 mb-3">
                <OctagramIcon size={14} className="text-crimson" filled />
                <span className="font-mono text-xs sm:text-[13px] font-bold tracking-[0.22em] text-crimson uppercase">
                  {PILLARS_CONTENT.code}
                </span>
                <span className="w-10 h-px bg-brass/75 inline-block" aria-hidden="true" />
              </div>

              <h2
                aria-label={PILLARS_CONTENT.heading}
                className="font-mincho font-extrabold text-ink tracking-tight"
              >
                <span className="block text-lg sm:text-2xl font-bold text-sepia mb-1">
                  この旅を彩る、
                </span>
                <span className="block text-[40px] sm:text-[60px] lg:text-[74px] leading-[1.06]">
                  <span className="text-crimson">4</span>つの挑戦
                </span>
              </h2>
            </div>

            <span
              className="hidden sm:block font-display italic font-bold text-7xl lg:text-[108px] leading-[0.8] text-brass/35 select-none"
              aria-hidden="true"
            >
              04
            </span>
          </div>
        </Reveal>

        {/* Frameless Ticket Strip for Beginner Welcome (Replaces DoubleBorderCard) */}
        <Reveal delay={0.05} className="mt-8 mb-6 sm:mb-10">
          <div className="bg-aged amber-lattice-subtle border-y border-hairline-strong px-5 py-6 sm:px-8 sm:py-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div>
              <div className="inline-flex items-center gap-2 bg-amber text-parchment px-3 py-1 mb-2.5 chamfer-sm">
                <span className="w-1.5 h-1.5 rotate-45 bg-parchment inline-block" />
                <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase">
                  BEGINNERS WELCOME // TEAM ROLES
                </span>
              </div>
              <h3 className="font-mincho text-xl sm:text-2xl font-extrabold text-ink">
                {welcomeBanner.title}
              </h3>
              <p className="mt-1 text-sm sm:text-[15px] text-sepia leading-relaxed">
                {welcomeBanner.description}
              </p>
            </div>

            {/* Sharp 0px Role Stamps */}
            <div className="flex flex-wrap gap-2 lg:max-w-md lg:justify-end">
              {welcomeBanner.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center px-3.5 py-1.5 border border-ink/40 bg-parchment text-xs sm:text-[13px] font-bold text-ink tracking-wide"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Alternating Zig-Zag Editorial Spreads with Oversized Cutout Illustrations */}
        <div className="divide-y divide-hairline-strong border-b border-hairline-strong">
          {items.map((pillar, index) => {
            const isEven = index % 2 === 1;
            return (
              <Reveal key={pillar.num} delay={0.05}>
                <article className="py-10 sm:py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  {/* Large Transparent Cutout Illustration Column */}
                  <div
                    className={`lg:col-span-6 ${
                      isEven ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <SmartImage
                      asset={pillar.image}
                      aspectClass="aspect-[5/4]"
                      variant="cutout"
                      backdrop={isEven ? 'compass' : 'medallion'}
                      className="max-w-[460px] lg:max-w-[480px] mx-auto"
                      imgClassName="scale-[1.2] sm:scale-[1.24] -translate-y-1.5"
                    />
                  </div>

                  {/* Giant Number & Editorial Copy Column */}
                  <div
                    className={`lg:col-span-6 ${
                      isEven ? 'lg:order-1 lg:pr-4' : 'lg:order-2 lg:pl-4'
                    }`}
                  >
                    <div className="flex items-end gap-4 mb-4">
                      <span
                        className="font-display italic font-bold text-[72px] sm:text-[96px] lg:text-[118px] leading-[0.78] text-crimson/25 select-none"
                        aria-hidden="true"
                      >
                        {pillar.num}
                      </span>
                      <div className="pb-1.5">
                        <span className="block font-mono text-[11px] font-bold tracking-[0.2em] text-amber uppercase">
                          CHALLENGE {pillar.num}
                        </span>
                        <span className="block font-mono text-xs tracking-[0.16em] text-sepia uppercase mt-0.5">
                          {pillar.enLabel}
                        </span>
                      </div>
                    </div>

                    <h3 className="font-mincho text-[28px] sm:text-[34px] lg:text-[40px] font-extrabold leading-[1.24] text-ink mb-2.5">
                      {pillar.title}
                    </h3>

                    <p className="font-mincho text-base sm:text-lg font-bold leading-[1.55] text-crimson border-l-[3px] border-crimson pl-3 mb-4">
                      {pillar.subtitle}
                    </p>

                    <p className="text-sm sm:text-base leading-[1.95] text-sepia max-w-xl">
                      {pillar.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
