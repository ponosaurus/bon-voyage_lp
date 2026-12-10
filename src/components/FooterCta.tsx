import React from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { EXTERNAL_CONFIG, FOOTER_CONTENT, HEADER_CONTENT } from '../data/content';
import { DoubleBorderCard } from './ui/DoubleBorderCard';
import { OctagramIcon } from './ui/OctagramIcon';
import { Reveal } from './ui/Reveal';
import { SharpButton } from './ui/SharpButton';

interface FooterCtaProps {
  onVoteClick: () => void;
  onConsultClick: () => void;
}

export const FooterCta: React.FC<FooterCtaProps> = ({ onVoteClick, onConsultClick }) => {
  const votingUrl = EXTERNAL_CONFIG.votingUrl.trim();
  const hasVotingUrl = votingUrl.length > 0;
  const instagramUrl = EXTERNAL_CONFIG.instagramUrl.trim();
  const hasInstagramUrl = instagramUrl.length > 0;
  const xUrl = EXTERNAL_CONFIG.xUrl.trim();
  const hasXUrl = xUrl.length > 0;

  return (
    <footer
      id="contact"
      className="scroll-mt-16 pt-20 pb-28 sm:py-28 bg-kraft kraft-ruled-grid border-t-2 border-ink"
    >
      <div className="max-w-[1040px] mx-auto px-5 sm:px-8">
        {/* Boarding-Pass / Expedition Invitation Finale */}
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
                BON VOYAGE PROJECT // IST 2027
              </span>
            </div>

            <div className="px-6 py-12 sm:px-14 sm:py-16 text-center islamic-lattice-subtle">
              <h2 className="font-mincho text-[26px] sm:text-4xl lg:text-[44px] font-extrabold leading-[1.32] tracking-tight text-ink max-w-2xl mx-auto">
                {FOOTER_CONTENT.heading}
              </h2>

              <p className="mt-5 text-sm sm:text-base leading-[1.95] text-sepia max-w-2xl mx-auto">
                {FOOTER_CONTENT.lead}
              </p>

              {/* Primary Vote CTA Button */}
              <div className="mt-9 sm:mt-10 flex justify-center">
                <SharpButton
                  href={hasVotingUrl ? votingUrl : undefined}
                  external={hasVotingUrl}
                  onClick={hasVotingUrl ? undefined : onVoteClick}
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto min-w-[300px]"
                >
                  <span>{FOOTER_CONTENT.voteButton}</span>
                  <ArrowUpRight size={18} strokeWidth={1.5} />
                </SharpButton>
              </div>

              {/* Instagram DM Consultation Desk */}
              <div className="mt-9 pt-7 border-t border-dashed border-ink/30 max-w-lg mx-auto">
                <span className="block font-mono text-[10px] font-bold tracking-[0.22em] text-amber uppercase mb-1.5">
                  {FOOTER_CONTENT.consultHeading}
                </span>
                <p className="text-xs sm:text-[13px] text-sepia mb-4">
                  {FOOTER_CONTENT.consultNote}
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                  <SharpButton
                    href={hasInstagramUrl ? instagramUrl : undefined}
                    external={hasInstagramUrl}
                    onClick={hasInstagramUrl ? undefined : onConsultClick}
                    variant="amber"
                    size="md"
                    className="w-full sm:w-auto sm:min-w-[240px]"
                  >
                    <MessageCircle size={16} strokeWidth={1.5} />
                    <span>{FOOTER_CONTENT.consultInstagramButton}</span>
                    <ArrowUpRight size={15} strokeWidth={1.5} />
                  </SharpButton>

                  <SharpButton
                    href={hasXUrl ? xUrl : undefined}
                    external={hasXUrl}
                    onClick={hasXUrl ? undefined : onConsultClick}
                    variant="amber"
                    size="md"
                    className="w-full sm:w-auto sm:min-w-[240px]"
                  >
                    <MessageCircle size={16} strokeWidth={1.5} />
                    <span>{FOOTER_CONTENT.consultXButton}</span>
                    <ArrowUpRight size={15} strokeWidth={1.5} />
                  </SharpButton>
                </div>
              </div>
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
