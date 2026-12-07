import React from 'react';
import { EXPERIMENT_CONTENT } from '../data/content';
import { OctagramIcon } from './ui/OctagramIcon';
import { Reveal } from './ui/Reveal';

const STRATEGY_LETTERS = ['A', 'B', 'C', 'D'] as const;

export const ExperimentPreview: React.FC = () => {
  const {
    code,
    heading,
    description,
    targetItems,
    metrics,
    strategies,
    mannersHeading,
    mannersSub,
    manners,
  } = EXPERIMENT_CONTENT;

  return (
    <section
      id="experiment"
      className="scroll-mt-16 py-20 sm:py-28 bg-kraft kraft-ruled-grid border-y-2 border-ink"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Climax Poster-Scale Title on Deeper Warm Kraft Paper */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-10 border-b-2 border-ink">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 mb-3">
                <span className="bg-crimson text-parchment font-mono text-[11px] font-bold tracking-[0.2em] px-3 py-1 chamfer-sm">
                  {code}
                </span>
                <span className="font-mono text-xs font-bold tracking-[0.16em] text-amber uppercase">
                  CLIMAX FIELDWORK
                </span>
              </div>

              <h2
                aria-label={heading}
                className="font-mincho font-extrabold tracking-tight text-ink"
              >
                <span className="block text-xl sm:text-2xl lg:text-[28px] font-bold text-ink/85 mb-1.5">
                  同一商品・4つの戦略で挑む
                </span>
                <span className="block text-[42px] sm:text-[64px] lg:text-[80px] leading-[1.05] text-crimson">
                  ガチ比較実験
                </span>
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="text-sm sm:text-[15px] leading-[1.9] text-ink/85">
                {description}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Ruled Spec Strip (Targets & Data Logs) */}
        <Reveal delay={0.05}>
          <div className="grid grid-cols-1 md:grid-cols-2 border-b border-ink/35 divide-y md:divide-y-0 md:divide-x divide-ink/35">
            <div className="py-4 md:pr-6 flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] font-bold tracking-[0.18em] text-amber uppercase mr-2">
                TARGETS //
              </span>
              {targetItems.map((item) => (
                <span
                  key={item}
                  className="text-xs font-medium px-3 py-1 border border-ink/30 bg-parchment/85 text-ink"
                >
                  {item}
                </span>
              ))}
            </div>
            <div className="py-4 md:pl-6 flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] font-bold tracking-[0.18em] text-crimson uppercase mr-2">
                METRICS //
              </span>
              {metrics.map((metric) => (
                <span
                  key={metric}
                  className="text-xs font-medium px-3 py-1 border border-ink/30 bg-parchment/85 text-ink"
                >
                  {metric}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Open Architectural Cross-Hair Matrix (No white card boxes!) */}
        <Reveal delay={0.08}>
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 border-b-2 border-ink">
            {strategies.map((strategy, idx) => {
              const isRightCol = idx % 2 === 1;
              const isBottomRow = idx >= 2;
              return (
                <article
                  key={strategy.code}
                  className={`group relative py-8 sm:py-10 ${
                    isRightCol ? 'md:pl-10 md:border-l border-ink/35' : 'md:pr-10'
                  } ${isBottomRow ? 'md:border-t border-ink/35' : ''}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="inline-flex flex-wrap items-center gap-2.5 mb-3">
                        <span className="font-mono text-[11px] font-bold tracking-[0.18em] px-3 py-1 bg-ink text-parchment chamfer-sm">
                          {strategy.code}
                        </span>
                        <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-amber uppercase">
                          {strategy.focusTag}
                        </span>
                      </div>

                      <h3 className="font-mincho text-xl sm:text-2xl font-extrabold text-ink mb-3 leading-snug group-hover:text-crimson transition-colors">
                        <span className="sr-only">{strategy.code}｜</span>
                        {strategy.title}
                      </h3>

                      <p className="text-sm sm:text-[15px] leading-[1.9] text-ink/85">
                        {strategy.body}
                      </p>
                    </div>

                    {/* Giant Serif Letterform Anchor (A / B / C / D) */}
                    <span
                      className="font-display font-bold text-6xl sm:text-7xl lg:text-[88px] leading-[0.8] text-crimson/20 group-hover:text-crimson/40 transition-colors select-none shrink-0"
                      aria-hidden="true"
                    >
                      {STRATEGY_LETTERS[idx]}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>

        {/* Pinned Parchment Field-Protocol Slip (3 Common Etiquette Rules) */}
        <Reveal delay={0.12} className="mt-12 sm:mt-14">
          <div className="bg-parchment border border-ink/40 border-l-4 border-l-crimson p-6 sm:p-8 shadow-[6px_6px_0px_rgba(42,33,28,0.12)]">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 mb-5 border-b border-hairline-strong">
              <div className="inline-flex items-center gap-2.5">
                <OctagramIcon size={16} className="text-crimson" filled />
                <h3 className="font-mincho text-lg sm:text-xl font-extrabold text-ink">
                  {mannersHeading}
                </h3>
              </div>
              <span className="font-mono text-[10px] sm:text-[11px] font-bold tracking-[0.18em] text-amber uppercase">
                {mannersSub}
              </span>
            </div>

            <ol className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-8">
              {manners.map((rule, index) => (
                <li key={index} className="flex items-start gap-3.5">
                  <span className="font-mono text-xs font-bold bg-crimson text-parchment px-2 py-0.5 shrink-0 mt-0.5 chamfer-sm">
                    0{index + 1}
                  </span>
                  <span className="text-sm leading-[1.85] text-ink font-medium">{rule}</span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
