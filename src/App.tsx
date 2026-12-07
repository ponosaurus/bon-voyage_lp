import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { EXTERNAL_CONFIG, HERO_CONTENT } from './data/content';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ConceptMovie } from './components/ConceptMovie';
import { TwoStageStrategy } from './components/TwoStageStrategy';
import { FourPillars } from './components/FourPillars';
import { ExperimentPreview } from './components/ExperimentPreview';
import { ScheduleRoadmap } from './components/ScheduleRoadmap';
import { FaqSection } from './components/FaqSection';
import { FooterCta } from './components/FooterCta';
import { IslamicDivider } from './components/ui/IslamicDivider';
import { SharpButton } from './components/ui/SharpButton';

export const App: React.FC = () => {
  const [pastHero, setPastHero] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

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
        <Header />

        {/* Main Magazine Spreads (Distinct paper tones & structures per section) */}
        <main>
          {/* 00: Parchment Magazine Cover */}
          <Hero />

          {/* 01: Aged Paper Essay & Cinema Frame */}
          <ConceptMovie />

          {/* 02: Full-Bleed Split (Parchment Left vs Warm Kraft Right) */}
          <TwoStageStrategy />

          {/* 03: Parchment Alternating Zig-Zag Feature with Giant Numerals */}
          <FourPillars />

          {/* Strategic Frieze Transition before Climax */}
          <IslamicDivider variant="band" accent="crimson" />

          {/* 04: Warm Kraft Fieldwork Strategy Board */}
          <ExperimentPreview />

          {/* 05: Aged Paper Railway Timetable & Bound Zine Showcase */}
          <ScheduleRoadmap />

          {/* 06: Parchment Sticky Q&A Index */}
          <FaqSection />
        </main>

        {/* 07: Warm Kraft + Boarding-Pass Invitation Finale */}
        <FooterCta />

        {/* Mobile Fixed Bottom CTA Bar (Hides at Hero & hides when Footer CTA enters view) */}
        <div
          className={`sm:hidden fixed bottom-0 inset-x-0 z-40 border-t-2 border-ink bg-parchment/95 backdrop-blur-xs px-4 py-2.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            showMobileBar ? 'translate-y-0' : 'translate-y-full'
          }`}
        >
          <SharpButton
            href={EXTERNAL_CONFIG.entryFormUrl}
            external
            variant="primary"
            size="md"
            className="w-full"
          >
            <span>{HERO_CONTENT.primaryCta}</span>
            <ArrowUpRight size={16} strokeWidth={1.5} />
          </SharpButton>
        </div>
      </div>
    </MotionConfig>
  );
};

export default App;
