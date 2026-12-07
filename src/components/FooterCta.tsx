import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { EXTERNAL_CONFIG, FOOTER_CONTENT, HEADER_CONTENT } from '../data/content';
import { DoubleBorderCard } from './ui/DoubleBorderCard';
import { OctagramIcon } from './ui/OctagramIcon';
import { Reveal } from './ui/Reveal';
import { SharpButton } from './ui/SharpButton';

export const FooterCta: React.FC = () => {
  const hasInstagram = EXTERNAL_CONFIG.instagramUrl.trim().length > 0;
  const hasX = EXTERNAL_CONFIG.xUrl.trim().length > 0;
  const hasAnySns = hasInstagram || hasX;

  return (
    <footer
      id="contact"
      className="scroll-mt-16 pt-20 pb-28 sm:py-28 bg-kraft kraft-ruled-grid border-t-2 border-ink"
    >
      <div className="max-w-[1040px] mx-auto px-5 sm:px-8">
        {/* Boarding-Pass / Expedition Invitation Finale (Reserved DoubleBorderCard #2) */}
        <Reveal>
          <DoubleBorderCard
            accent="crimson"
            className="bg-parchment shadow-[12px_12px_0px_rgba(42,33,28,0.18)]"
            innerClassName="p-0"
          >
            {/* Top Boarding-Pass Crimson Masthead Strip */}
            <div className="bg-crimson text-parchment px-5 sm:px-10 py-3 flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <OctagramIcon size={15} className="text-parchment" filled />
                <span className="font-mono text-[11px] font-bold tracking-[0.22em] uppercase">
                  {FOOTER_CONTENT.code}
                </span>
              </div>
              <span className="font-mono text-[10px] tracking-[0.2em] text-parchment/85 uppercase">
                BOARDING INVITATION // IST 2027
              </span>
            </div>

            <div className="px-6 py-12 sm:px-14 sm:py-16 text-center islamic-lattice-subtle">
              <h2 className="font-mincho text-[26px] sm:text-4xl lg:text-[44px] font-extrabold leading-[1.32] tracking-tight text-ink max-w-2xl mx-auto">
                {FOOTER_CONTENT.heading}
              </h2>

              <p className="mt-5 text-sm sm:text-base leading-[1.95] text-sepia max-w-xl mx-auto">
                {FOOTER_CONTENT.lead}
              </p>

              {/* Primary CTA Button */}
              <div className="mt-9 sm:mt-10 flex justify-center">
                <SharpButton
                  href={EXTERNAL_CONFIG.entryFormUrl}
                  external
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto min-w-[290px]"
                >
                  <span>{FOOTER_CONTENT.ctaButton}</span>
                  <ArrowUpRight size={18} strokeWidth={1.5} />
                </SharpButton>
              </div>

              {/* SNS Links (Auto-hidden individually if set to '') */}
              {hasAnySns && (
                <div className="mt-9 pt-6 border-t border-dashed border-ink/30 max-w-md mx-auto">
                  <span className="block font-mono text-[10px] font-bold tracking-[0.22em] text-amber uppercase mb-3.5">
                    OFFICIAL SNS ACCOUNTS
                  </span>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    {hasInstagram && (
                      <SharpButton
                        href={EXTERNAL_CONFIG.instagramUrl}
                        external
                        variant="amber"
                        size="sm"
                        className="min-w-[152px]"
                      >
                        <span className="font-mono font-bold">
                          {FOOTER_CONTENT.snsLabels.instagram}
                        </span>
                        <ArrowUpRight size={14} strokeWidth={1.5} />
                      </SharpButton>
                    )}

                    {hasX && (
                      <SharpButton
                        href={EXTERNAL_CONFIG.xUrl}
                        external
                        variant="amber"
                        size="sm"
                        className="min-w-[152px]"
                      >
                        <span className="font-mono font-bold">
                          {FOOTER_CONTENT.snsLabels.x}
                        </span>
                        <ArrowUpRight size={14} strokeWidth={1.5} />
                      </SharpButton>
                    )}
                  </div>
                </div>
              )}
            </div>
          </DoubleBorderCard>
        </Reveal>

        {/* Bottom Editorial Colophon */}
        <div className="mt-14 pt-8 border-t border-ink/30 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="inline-flex items-center gap-2.5">
            <OctagramIcon size={16} className="text-crimson" filled />
            <span className="font-mono text-xs font-bold tracking-[0.16em] text-ink">
              {HEADER_CONTENT.brandEn}
            </span>
          </div>

          <nav aria-label="フッターナビゲーション" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {HEADER_CONTENT.navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-mono text-xs font-bold tracking-wider text-ink/80 hover:text-crimson transition-colors py-1"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <p className="font-mono text-[11px] tracking-wider text-ink/75">
            {FOOTER_CONTENT.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};
