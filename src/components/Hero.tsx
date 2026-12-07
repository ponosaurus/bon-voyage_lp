import React from 'react';
import { ArrowUpRight, MessageCircle, Play } from 'lucide-react';
import { EXTERNAL_CONFIG, HERO_CONTENT, IMAGE_ASSETS } from '../data/content';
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

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-parchment pt-6 pb-16 sm:pt-10 sm:pb-24 lg:pt-12 lg:pb-28 border-b border-hairline-strong"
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
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 mb-8 sm:mb-12 border-b-2 border-ink">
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

        {/* Magazine Cover Spread: Left Giant Display Type (7 cols) / Right Huge Cutout Illustration (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: High Jump-Ratio Cover Typography */}
          <Reveal className="lg:col-span-7">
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

                {/* Giant Cover Headline with Particle Scale Rhythm (Shippori Mincho 800) */}
                <h1
                  aria-label={HERO_CONTENT.titleLines.join('')}
                  className="font-mincho font-extrabold text-ink tracking-tight"
                >
                  <span className="block leading-[1.08]">
                    <span className="text-[40px] sm:text-[62px] xl:text-[78px]">
                      自作アプリ
                    </span>
                    <span className="text-[26px] sm:text-[40px] xl:text-[50px] font-bold text-ink/80 ml-0.5">
                      で
                    </span>
                  </span>
                  <span className="block mt-1.5 sm:mt-2 leading-[1.06]">
                    <span className="text-[46px] sm:text-[72px] xl:text-[90px] text-crimson">
                      値切り
                    </span>
                    <span className="text-[28px] sm:text-[44px] xl:text-[54px] font-bold text-ink mx-0.5">
                      に挑む
                    </span>
                    <span className="text-[46px] sm:text-[72px] xl:text-[90px] text-crimson">
                      旅
                    </span>
                  </span>
                </h1>

                {/* Catchphrase */}
                <p className="mt-6 sm:mt-8 font-mincho text-base sm:text-[21px] font-bold leading-[1.65] text-ink border-l-[3px] border-crimson pl-4">
                  {HERO_CONTENT.catchphrase}
                </p>
              </div>
            </div>

            {/* Frameless Ruled Schedule Masthead */}
            <div className="mt-8 sm:mt-10 border-y border-hairline-strong py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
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

            {/* Primary Vote CTA & Secondary Trailer CTA */}
            <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
              <SharpButton
                href={hasVotingUrl ? votingUrl : undefined}
                external={hasVotingUrl}
                onClick={hasVotingUrl ? undefined : onVoteClick}
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              >
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowUpRight size={18} strokeWidth={1.5} />
              </SharpButton>

              <SharpButton
                href="#trailer"
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
              >
                <Play size={15} strokeWidth={1.5} className="text-crimson" />
                <span>{HERO_CONTENT.secondaryCta}</span>
              </SharpButton>
            </div>

            {/* Subtle Instagram DM Consultation Sub-Link */}
            <div className="mt-3.5">
              {hasInstagramUrl ? (
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] py-1.5 text-xs sm:text-[13px] font-medium text-amber hover:text-crimson transition-colors underline underline-offset-4 decoration-amber/50 hover:decoration-crimson"
                >
                  <MessageCircle size={14} strokeWidth={1.5} />
                  <span>{HERO_CONTENT.consultLinkLabel}</span>
                  <ArrowUpRight size={13} strokeWidth={1.5} />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onConsultClick}
                  className="inline-flex items-center gap-1.5 min-h-[44px] py-1.5 text-xs sm:text-[13px] font-medium text-amber hover:text-crimson transition-colors underline underline-offset-4 decoration-amber/50 hover:decoration-crimson cursor-pointer"
                >
                  <MessageCircle size={14} strokeWidth={1.5} />
                  <span>{HERO_CONTENT.consultLinkLabel}</span>
                  <ArrowUpRight size={13} strokeWidth={1.5} />
                </button>
              )}
            </div>
          </Reveal>

          {/* Right Column: Oversized Transparent Cutout Illustration Slot */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="relative max-w-[460px] mx-auto lg:max-w-none lg:pl-2">
              <SmartImage
                asset={IMAGE_ASSETS.heroMain}
                aspectClass="aspect-[4/5]"
                variant="cutout"
                backdrop="arch"
                priority
                className="lg:scale-[1.04]"
              />

              {/* Minimal Editorial Fig. Caption */}
              <div className="mt-3 flex items-center justify-between pt-2 border-t border-hairline px-1">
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
