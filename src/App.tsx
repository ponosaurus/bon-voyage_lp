import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import {
  EXTERNAL_CONFIG,
  FOOTER_CONTENT,
  HERO_CONTENT,
  POPUP_NOTICES,
  type NoticeModalType,
} from './data/content';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ConceptMovie } from './components/ConceptMovie';
import { TwoStageStrategy } from './components/TwoStageStrategy';
import { FourPillars } from './components/FourPillars';
import { ExperimentPreview } from './components/ExperimentPreview';
import { ScheduleRoadmap } from './components/ScheduleRoadmap';
import { FaqSection } from './components/FaqSection';
import { FooterCta } from './components/FooterCta';
import { EditorialModal } from './components/ui/EditorialModal';
import { IslamicDivider } from './components/ui/IslamicDivider';
import { SharpButton } from './components/ui/SharpButton';

export const App: React.FC = () => {
  const [pastHero, setPastHero] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const [activeNotice, setActiveNotice] = useState<NoticeModalType | null>(null);

  const votingUrl = EXTERNAL_CONFIG.votingUrl.trim();
  const hasVotingUrl = votingUrl.length > 0;
  const instagramUrl = EXTERNAL_CONFIG.instagramUrl.trim();
  const hasInstagramUrl = instagramUrl.length > 0;

  useEffect(() => {
    const handleScroll = () => {
      setPastHero(window.scrollY > 540);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const footerEl = document.getElementById('contact');
    let observer: IntersectionObserver | null = null;
    if (footerEl && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          setFooterVisible(entry.isIntersecting);
        },
        { threshold: 0.12 },
      );
      observer.observe(footerEl);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer?.disconnect();
    };
  }, []);

  const showMobileBar = pastHero && !footerVisible;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-parchment text-ink selection:bg-crimson selection:text-parchment">
        {/* Lightweight Tiled Parchment Paper Grain Overlay */}
        <svg className="paper-noise-overlay" aria-hidden="true">
          <defs>
            <filter id="parchment-grain-tile" x="0%" y="0%" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.85"
                numOctaves="2"
                stitchTiles="stitch"
              />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <pattern
              id="grain-repeat"
              width="180"
              height="180"
              patternUnits="userSpaceOnUse"
            >
              <rect width="180" height="180" filter="url(#parchment-grain-tile)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grain-repeat)" />
        </svg>

        {/* Sticky Editorial Header */}
        <Header onVoteClick={() => setActiveNotice('voting')} />

        {/* Main Magazine Spreads */}
        <main>
          <Hero
            onVoteClick={() => setActiveNotice('voting')}
            onConsultClick={() => setActiveNotice('instagram')}
          />
          <ConceptMovie />
          <TwoStageStrategy />
          <FourPillars />
          <IslamicDivider variant="band" accent="crimson" />
          <ExperimentPreview />
          <ScheduleRoadmap />
          <FaqSection />
        </main>

        {/* Closing Vote & Consultation Finale */}
        <FooterCta
          onVoteClick={() => setActiveNotice('voting')}
          onConsultClick={() => setActiveNotice('instagram')}
        />

        {/* Mobile Fixed Bottom CTA Bar (Vote + Instagram DM Consultation) */}
        <div
          className={`sm:hidden fixed bottom-0 inset-x-0 z-40 border-t-2 border-ink bg-parchment/95 backdrop-blur-xs px-3.5 py-2.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            showMobileBar ? 'translate-y-0' : 'translate-y-full'
          }`}
        >
          <div className="flex items-center gap-2">
            <SharpButton
              href={hasVotingUrl ? votingUrl : undefined}
              external={hasVotingUrl}
              onClick={hasVotingUrl ? undefined : () => setActiveNotice('voting')}
              variant="primary"
              size="sm"
              className="flex-1 px-3 whitespace-nowrap"
            >
              <span>{HERO_CONTENT.primaryCta}</span>
              <ArrowUpRight size={14} strokeWidth={1.5} />
            </SharpButton>

            <SharpButton
              href={hasInstagramUrl ? instagramUrl : undefined}
              external={hasInstagramUrl}
              onClick={hasInstagramUrl ? undefined : () => setActiveNotice('instagram')}
              variant="amber"
              size="sm"
              className="shrink-0 px-3 whitespace-nowrap"
              ariaLabel={FOOTER_CONTENT.consultButton}
            >
              <MessageCircle size={14} strokeWidth={1.5} />
              <span>{FOOTER_CONTENT.mobileConsultShort}</span>
            </SharpButton>
          </div>
        </div>

        {/* Pre-Release Notice Popup Modal (Zero Border-Radius) */}
        <EditorialModal
          notice={activeNotice ? POPUP_NOTICES[activeNotice] : null}
          onClose={() => setActiveNotice(null)}
        />
      </div>
    </MotionConfig>
  );
};

export default App;
