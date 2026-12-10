import React from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { EXTERNAL_CONFIG, HERO_CONTENT, HERO_LOGO_ICONS, IMAGE_ASSETS } from '../data/content';
import { OctagramIcon } from './ui/OctagramIcon';
import { SharpButton } from './ui/SharpButton';
import { SmartImage } from './ui/SmartImage';
import { Reveal } from './ui/Reveal';

interface HeroProps {
  onVoteClick: () => void;
  onConsultClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onVoteClick, onConsultClick }) => {
  const votingUrl = EXTERNAL_CONFIG.votingUrl.trim();
  const hasVotingUrl = votingUrl.length > 0;
  const instagramUrl = EXTERNAL_CONFIG.instagramUrl.trim();
  const hasInstagramUrl = instagramUrl.length > 0;
  const xUrl = EXTERNAL_CONFIG.xUrl.trim();
  const hasXUrl = xUrl.length > 0;

  const consultLinkClass =
    'inline-flex items-center gap-1.5 min-h-[44px] py-1.5 text-xs sm:text-[13px] font-medium text-amber hover:text-crimson transition-colors underline underline-offset-4 decoration-amber/50 hover:decoration-crimson cursor-pointer';

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-parchment pt-5 pb-12 sm:pt-8 sm:pb-18 lg:pt-10 lg:pb-20 border-b border-hairline-strong"
    >
      {/* Oversized Magazine Cover Watermark */}
      <div
        className="pointer-events-none select-none absolute -bottom-6 right-0 sm:right-6 font-display italic font-bold text-[88px] sm:text-[150px] lg:text-[210px] leading-none tracking-tight text-brass/[0.11]"
        aria-hidden="true"
      >
        Istanbul ’27
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Top Magazine Issue Masthead Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-6 sm:mb-9 border-b-2 border-ink">
          <div className="inline-flex items-center gap-2">
            <OctagramIcon size={14} className="text-crimson" filled />
            <span className="font-mono text-[11px] sm:text-xs font-bold tracking-[0.2em] text-crimson">
              {HERO_CONTENT.upperLabel}
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-4">
            <span className="font-mono text-[11px] tracking-[0.16em] text-sepia">
              {HERO_CONTENT.coordinates}
            </span>
            <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-amber">
              ISSUE 01
            </span>
          </div>
        </div>

        {/* Magazine Cover Spread: Left Display Logo Lockup (6 cols) / Right Isometric Diorama (6 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* Left Column: High Jump-Ratio Cover Typography */}
          <Reveal className="lg:col-span-6">
            <div className="flex items-stretch gap-4 sm:gap-6">
              {/* Vertical Magazine Spine Callout */}
              <div
                className="hidden sm:flex flex-col items-center justify-between border-r-2 border-ink/80 pr-4 py-1 select-none shrink-0"
                aria-hidden="true"
              >
                <OctagramIcon size={14} className="text-crimson" filled />
                <span className="writing-vertical font-mincho text-sm font-bold tracking-[0.38em] text-ink py-3">
                  イスタンブール渡航計画
                </span>
                <span className="font-mono text-[10px] font-bold tracking-widest text-amber">
                  ’27
                </span>
              </div>

              <div className="flex-1 min-w-0">
                {/* Mobile-only compact edition stamp */}
                <div className="sm:hidden inline-flex items-center gap-2 bg-ink text-parchment px-3 py-1 mb-4 chamfer-sm">
                  <span className="font-mincho text-[11px] font-bold tracking-[0.22em]">
                    イスタンブール渡航計画
                  </span>
                </div>

                {/* Logo-Style Cover Headline Lockup (Shippori Mincho 800 + Brass Code/Phone Motifs) */}
                <h1
                  aria-label={HERO_CONTENT.titleLines.join('')}
                  className="relative inline-block font-mincho font-extrabold text-ink py-0.5 pl-2 pr-3 sm:pl-3 sm:pr-5"
                >
                  {/* Decorative Smartphone Icon — tilted behind lower-left of 「値」 & left of 「に挑む」 */}
                  <img
                    src={HERO_LOGO_ICONS.phone.src}
                    alt=""
                    aria-hidden="true"
                    decoding="async"
                    className="pointer-events-none select-none absolute z-0 left-0 bottom-0 sm:left-0.5 sm:bottom-0 w-[66px] sm:w-[94px] xl:w-[112px] h-auto -rotate-[16deg] opacity-75"
                  />

                  {/* Tier 1: 「自作アプリで」 + Tilted Code Icon (</>) tucked behind 「リで」 */}
                  <span className="relative block w-fit leading-none pl-1 sm:pl-1.5">
                    <img
                      src={HERO_LOGO_ICONS.code.src}
                      alt=""
                      aria-hidden="true"
                      decoding="async"
                      className="pointer-events-none select-none absolute z-0 -right-3 -top-5 sm:-right-4 sm:-top-7 xl:-right-5 xl:-top-9 w-[66px] sm:w-[94px] xl:w-[114px] h-auto rotate-[13deg] opacity-75"
                    />
                    <span className="relative z-10 text-[38px] sm:text-[54px] xl:text-[66px] tracking-[-0.06em] title-soft-shadow">
                      自作アプリ
                    </span>
                    <span className="relative z-10 text-[25px] sm:text-[35px] xl:text-[42px] font-bold text-ink/85 -ml-0.5 sm:-ml-1">
                      で
                    </span>
                  </span>

                  {/* Tier 2: Centerpiece 「値切り」 (Only crimson word, scaled larger & pulled tight vertically) */}
                  <span className="relative z-10 block -mt-1.5 sm:-mt-2.5 xl:-mt-3.5 pl-3.5 sm:pl-6 xl:pl-7 leading-none">
                    <span className="text-[66px] sm:text-[96px] xl:text-[116px] tracking-[-0.06em] text-crimson title-soft-shadow-strong">
                      値切り
                    </span>
                  </span>

                  {/* Tier 3: 「に挑む旅」 (Right-aligned tightly under 「値切り」, 「旅」 in normal sepia ink) */}
                  <span className="relative z-10 flex items-baseline justify-end -mt-2 sm:-mt-3 xl:-mt-4 pr-0.5 leading-none">
                    <span className="text-[24px] sm:text-[34px] xl:text-[40px] font-bold tracking-[-0.05em] text-ink mr-0.5">
                      に挑む
                    </span>
                    <span className="text-[46px] sm:text-[66px] xl:text-[80px] text-ink title-soft-shadow">
                      旅
                    </span>
                  </span>
                </h1>

                {/* Catchphrase */}
                <p className="mt-4 sm:mt-6 font-mincho text-base sm:text-[19px] xl:text-[21px] font-bold leading-[1.6] text-ink border-l-[3px] border-crimson pl-3.5 sm:pl-4">
                  {HERO_CONTENT.catchphrase}
                </p>
              </div>
            </div>

            {/* Frameless Ruled Schedule Masthead */}
            <div className="mt-6 sm:mt-7 border-y border-hairline-strong py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-mono text-sm sm:text-base font-bold tracking-[0.12em] text-ink">
                    {HERO_CONTENT.dateCode}
                  </span>
                  <span className="text-brass font-mono text-xs" aria-hidden="true">
                    //
                  </span>
                  <span className="font-mono text-xs sm:text-sm font-bold tracking-[0.16em] text-amber">
                    {HERO_CONTENT.locationCode}
                  </span>
                </div>
                <p className="mt-1 text-xs text-sepia">{HERO_CONTENT.dateNote}</p>
              </div>

              <div className="inline-flex items-center gap-2 self-start sm:self-center bg-amber text-parchment px-3.5 py-1.5 shrink-0 chamfer-sm">
                <span className="w-1.5 h-1.5 rotate-45 bg-parchment inline-block" />
                <span className="font-mono text-[11px] font-bold tracking-[0.16em]">
                  5 NIGHTS 6 DAYS
                </span>
              </div>
            </div>

            {/* Primary Vote CTA */}
            <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
              <SharpButton
                href={hasVotingUrl ? votingUrl : undefined}
                external={hasVotingUrl}
                onClick={hasVotingUrl ? undefined : onVoteClick}
                variant="primary"
                size="lg"
                className="w-full sm:w-auto sm:min-w-[280px]"
              >
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowUpRight size={18} strokeWidth={1.5} />
              </SharpButton>
            </div>

            {/* Subtle Instagram / X DM Consultation Sub-Links */}
            <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-0">
              <span className="inline-flex items-center gap-1.5 min-h-[44px] py-1.5 text-xs sm:text-[13px] font-bold text-ink">
                <MessageCircle size={14} strokeWidth={1.5} className="text-amber" />
                {HERO_CONTENT.consultPrefix}
              </span>

              {hasInstagramUrl ? (
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={consultLinkClass}
                >
                  <span>{HERO_CONTENT.consultInstagramLabel}</span>
                  <ArrowUpRight size={13} strokeWidth={1.5} />
                </a>
              ) : (
                <button type="button" onClick={onConsultClick} className={consultLinkClass}>
                  <span>{HERO_CONTENT.consultInstagramLabel}</span>
                  <ArrowUpRight size={13} strokeWidth={1.5} />
                </button>
              )}

              {hasXUrl ? (
                <a
                  href={xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={consultLinkClass}
                >
                  <span>{HERO_CONTENT.consultXLabel}</span>
                  <ArrowUpRight size={13} strokeWidth={1.5} />
                </a>
              ) : (
                <button type="button" onClick={onConsultClick} className={consultLinkClass}>
                  <span>{HERO_CONTENT.consultXLabel}</span>
                  <ArrowUpRight size={13} strokeWidth={1.5} />
                </button>
              )}
            </div>
          </Reveal>

          {/* Right Column: Oversized Transparent Cutout Diorama Slot */}
          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="relative max-w-[460px] sm:max-w-[520px] mx-auto lg:max-w-none">
              <SmartImage
                asset={IMAGE_ASSETS.heroMain}
                aspectClass="aspect-[5/4]"
                variant="cutout"
                backdrop="none"
                priority
                imgClassName="scale-[1.26] sm:scale-[1.3]"
              />

              {/* Minimal Editorial Fig. Caption */}
              <div className="mt-2 flex items-center justify-between pt-2 border-t border-hairline px-1">
                <span className="font-mono text-[10px] tracking-[0.2em] text-sepia uppercase">
                  {HERO_CONTENT.editionStamp}
                </span>
                <span className="font-display italic text-sm text-amber">Fig. 01</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
