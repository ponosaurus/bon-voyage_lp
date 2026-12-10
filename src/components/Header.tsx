import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { EXTERNAL_CONFIG, HEADER_CONTENT } from '../data/content';
import { OctagramIcon } from './ui/OctagramIcon';
import { SharpButton } from './ui/SharpButton';

interface HeaderProps {
  onVoteClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onVoteClick }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const votingUrl = EXTERNAL_CONFIG.votingUrl.trim();
  const hasVotingUrl = votingUrl.length > 0;

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      id="top"
      className="sticky top-0 z-50 w-full bg-parchment/95 backdrop-blur-xs border-b border-hairline-strong"
    >
      {/* Crisp solid double editorial rule (no gradient) */}
      <div className="h-[2px] w-full bg-crimson" />
      <div className="h-px w-full bg-brass/45" />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 h-16 sm:h-[70px] flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a
          href="#hero"
          className="group inline-flex items-center gap-2.5 min-h-[44px] py-1 focus:outline-none shrink-0"
          onClick={() => setMenuOpen(false)}
        >
          <OctagramIcon
            size={22}
            className="text-crimson transition-transform duration-500 group-hover:rotate-45"
            filled
          />
          <div className="flex flex-col leading-none">
            <span className="font-mono text-xs sm:text-[13px] font-bold tracking-[0.16em] text-ink">
              {HEADER_CONTENT.brandEn}
            </span>
            <span className="font-mono text-[9px] tracking-[0.22em] text-amber mt-1">
              {HEADER_CONTENT.brandSub}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="主要ナビゲーション" className="hidden lg:flex items-center gap-4 xl:gap-6">
          {HEADER_CONTENT.navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-2 min-h-[44px] inline-flex flex-col justify-center text-ink hover:text-crimson transition-colors whitespace-nowrap"
            >
              <span className="font-mono text-[11px] tracking-[0.14em] uppercase leading-tight">
                {item.label}
              </span>
              <span className="text-[10px] text-sepia group-hover:text-crimson/80 leading-tight mt-0.5">
                {item.jp}
              </span>
              <span
                className="absolute bottom-1 left-0 w-full h-px bg-crimson origin-left scale-x-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                aria-hidden="true"
              />
            </a>
          ))}
        </nav>

        {/* Desktop CTA & Mobile Drawer Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden sm:block">
            <SharpButton
              href={hasVotingUrl ? votingUrl : undefined}
              external={hasVotingUrl}
              onClick={hasVotingUrl ? undefined : onVoteClick}
              variant="primary"
              size="sm"
              className="whitespace-nowrap"
            >
              <span>{HEADER_CONTENT.ctaLabel}</span>
              <ArrowUpRight size={14} strokeWidth={1.5} />
            </SharpButton>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'メニューを閉じる' : 'メニューを開く'}
            className="lg:hidden inline-flex items-center justify-center gap-1.5 min-w-[44px] min-h-[44px] px-3 border border-hairline-strong bg-parchment text-ink hover:border-crimson hover:text-crimson transition-colors cursor-pointer"
          >
            <span className="font-mono text-[10px] tracking-[0.16em] uppercase">
              {menuOpen ? 'CLOSE' : 'MENU'}
            </span>
            {menuOpen ? (
              <X size={18} strokeWidth={1.25} />
            ) : (
              <Menu size={18} strokeWidth={1.25} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer + Backdrop */}
      {menuOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 top-[67px] bg-ink/25 z-40"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <div
            id="mobile-nav-drawer"
            className="lg:hidden relative z-50 border-t border-hairline-strong bg-parchment px-5 py-6 shadow-[0_16px_32px_rgba(42,33,28,0.16)]"
          >
            <nav aria-label="モバイルナビゲーション" className="flex flex-col divide-y divide-hairline">
              {HEADER_CONTENT.navItems.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="min-h-[48px] py-2.5 flex items-center justify-between text-ink hover:text-crimson transition-colors"
                >
                  <span className="inline-flex items-baseline gap-3.5">
                    <span className="font-display italic font-bold text-lg text-amber w-6">
                      0{index + 1}
                    </span>
                    <span className="font-mincho text-base font-bold">
                      {item.jp}
                    </span>
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.18em] text-sepia uppercase">
                    {item.label}
                  </span>
                </a>
              ))}
            </nav>

            <div className="mt-5 pt-4 border-t border-hairline-strong">
              <SharpButton
                href={hasVotingUrl ? votingUrl : undefined}
                external={hasVotingUrl}
                onClick={() => {
                  setMenuOpen(false);
                  if (!hasVotingUrl) onVoteClick();
                }}
                variant="primary"
                size="md"
                className="w-full"
              >
                <span>{HEADER_CONTENT.ctaLabel}</span>
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </SharpButton>
            </div>
          </div>
        </>
      )}
    </header>
  );
};
