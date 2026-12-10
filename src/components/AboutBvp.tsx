import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { ABOUT_BVP_CONTENT, EXTERNAL_CONFIG } from '../data/content';
import { OctagramIcon } from './ui/OctagramIcon';
import { Reveal } from './ui/Reveal';
import { SharpButton } from './ui/SharpButton';

export const AboutBvp: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyInviteCode = async () => {
    try {
      await navigator.clipboard.writeText(EXTERNAL_CONFIG.inviteCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for older in-app WebViews
      const textarea = document.createElement('textarea');
      textarea.value = EXTERNAL_CONFIG.inviteCode;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section
      id="about"
      className="scroll-mt-16 py-16 sm:py-24 bg-kraft kraft-ruled-grid border-b-2 border-ink"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Top Spread: Program Overview (Left 7 cols) × Invitation Ticket Stub (Right 5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Editorial Program Explanation */}
          <Reveal className="lg:col-span-7">
            <div className="flex items-end gap-4 sm:gap-5 mb-3">
              <span
                className="font-display italic font-bold text-5xl sm:text-7xl lg:text-[84px] leading-[0.8] text-brass/45 select-none"
                aria-hidden="true"
              >
                01
              </span>
              <div className="pb-1">
                <div className="inline-flex items-center gap-2.5">
                  <OctagramIcon size={14} className="text-crimson" filled />
                  <span className="font-mono text-xs sm:text-[13px] font-bold tracking-[0.22em] text-crimson uppercase">
                    {ABOUT_BVP_CONTENT.code}
                  </span>
                  <span className="w-8 sm:w-12 h-px bg-brass/75 inline-block" aria-hidden="true" />
                </div>
                <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] text-amber uppercase mt-1">
                  {ABOUT_BVP_CONTENT.enSub}
                </p>
              </div>
            </div>

            <h2 className="font-mincho text-[30px] sm:text-[42px] lg:text-[50px] font-extrabold leading-[1.18] tracking-tight text-ink">
              <span className="font-display font-bold tracking-normal text-crimson">
                {ABOUT_BVP_CONTENT.headingEn}
              </span>
              <span className="ml-2 text-[24px] sm:text-[34px] lg:text-[40px]">
                {ABOUT_BVP_CONTENT.headingJpSuffix}
              </span>
            </h2>

            <div className="mt-5 sm:mt-6 space-y-4 text-sm sm:text-base leading-[1.95] text-ink/90 max-w-2xl">
              {ABOUT_BVP_CONTENT.leadParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          {/* Right Column: Sharp Boarding-Stub Box for Invite Code & Official Site */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="border-2 border-ink bg-parchment shadow-[8px_8px_0px_rgba(42,33,28,0.15)]">
              {/* Ticket Header Strip */}
              <div className="bg-ink text-parchment px-4 sm:px-5 py-2.5 flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] sm:text-[11px] font-bold tracking-[0.2em] text-brass uppercase">
                  {ABOUT_BVP_CONTENT.ticketBadge}
                </span>
                <OctagramIcon size={13} className="text-brass shrink-0" filled />
              </div>

              <div className="p-5 sm:p-6 islamic-lattice-subtle">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="block font-mono text-[11px] font-bold tracking-[0.18em] text-amber">
                      {ABOUT_BVP_CONTENT.ticketLabel}
                    </span>
                    <code className="block mt-0.5 font-mono text-2xl sm:text-[28px] font-bold tracking-[0.16em] text-crimson select-all">
                      {EXTERNAL_CONFIG.inviteCode}
                    </code>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyInviteCode}
                    aria-label={`招待コード ${EXTERNAL_CONFIG.inviteCode} をコピー`}
                    className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 border font-mono text-xs font-bold tracking-[0.14em] transition-colors cursor-pointer ${
                      copied
                        ? 'border-crimson bg-crimson text-parchment'
                        : 'border-ink bg-parchment text-ink hover:border-crimson hover:text-crimson'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check size={14} strokeWidth={1.75} />
                        <span>COPIED</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} strokeWidth={1.5} />
                        <span>COPY</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="mt-3 text-xs sm:text-[13px] leading-[1.75] text-sepia">
                  {ABOUT_BVP_CONTENT.ticketDescription}
                </p>

                <div className="mt-4 pt-4 border-t border-dashed border-ink/30">
                  <SharpButton
                    href={EXTERNAL_CONFIG.officialSiteUrl}
                    external
                    variant="secondary"
                    size="sm"
                    className="w-full"
                  >
                    <span>{ABOUT_BVP_CONTENT.officialLinkLabel}</span>
                    <ArrowUpRight size={15} strokeWidth={1.5} />
                  </SharpButton>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bottom 3-Column Ruled Newspaper Dossier (Frameless columns, zero uniform cards) */}
        <Reveal delay={0.12} className="mt-10 sm:mt-14">
          <div className="border-t-2 border-ink pt-7 sm:pt-8 grid grid-cols-1 md:grid-cols-3 gap-7 md:gap-0 md:divide-x divide-ink/30">
            {ABOUT_BVP_CONTENT.points.map((point, idx) => (
              <div
                key={point.code}
                className={
                  idx === 0 ? 'md:pr-7' : idx === 1 ? 'md:px-7' : 'md:pl-7'
                }
              >
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="font-mono text-[10px] font-bold tracking-[0.18em] px-2.5 py-1 bg-crimson text-parchment chamfer-sm">
                    {point.code}
                  </span>
                  <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-amber uppercase">
                    {point.enLabel}
                  </span>
                </div>
                <h3 className="font-mincho text-lg sm:text-xl font-extrabold text-ink mb-2">
                  {point.title}
                </h3>
                <p className="text-xs sm:text-sm leading-[1.85] text-ink/85">
                  {point.body}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
