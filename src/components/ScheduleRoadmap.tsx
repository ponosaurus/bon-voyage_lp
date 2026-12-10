import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { SCHEDULE_CONTENT } from '../data/content';
import { DoubleBorderCard } from './ui/DoubleBorderCard';
import { OctagramIcon } from './ui/OctagramIcon';
import { Reveal } from './ui/Reveal';
import { SectionHeader } from './ui/SectionHeader';
import { SmartImage } from './ui/SmartImage';

export const ScheduleRoadmap: React.FC = () => {
  const [openDays, setOpenDays] = useState<Record<string, boolean>>({
    'DAY 01': true,
    'DAY 04': true,
  });

  const allExpanded = SCHEDULE_CONTENT.days.every((d) => openDays[d.dayCode]);

  const toggleDay = (dayCode: string) => {
    setOpenDays((prev) => ({ ...prev, [dayCode]: !prev[dayCode] }));
  };

  const toggleAllDays = () => {
    if (allExpanded) {
      setOpenDays({});
    } else {
      const next: Record<string, boolean> = {};
      SCHEDULE_CONTENT.days.forEach((d) => {
        next[d.dayCode] = true;
      });
      setOpenDays(next);
    }
  };

  return (
    <section
      id="schedule"
      className="scroll-mt-16 py-20 sm:py-28 bg-aged border-b border-hairline-strong"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            code={SCHEDULE_CONTENT.code}
            chapterNum="06"
            heading={SCHEDULE_CONTENT.heading}
            accent="amber"
          />
        </Reveal>

        {/* Part 1: Frameless Railway-Timetable Ledger (No outer box borders!) */}
        <Reveal delay={0.05}>
          <div className="mb-16 sm:mb-24">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
              <div>
                <h3 className="font-mincho text-2xl sm:text-3xl font-extrabold text-ink">
                  {SCHEDULE_CONTENT.itinerarySubheading}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-sepia">
                  {SCHEDULE_CONTENT.itineraryNote}
                </p>
              </div>

              <button
                type="button"
                onClick={toggleAllDays}
                className="self-start sm:self-auto min-h-[44px] px-4 py-2 border border-ink/50 bg-parchment hover:border-crimson hover:text-crimson transition-colors font-mono text-xs font-bold tracking-wider text-ink cursor-pointer"
              >
                {allExpanded ? '− すべて折りたたむ' : '+ 全日程を展開する'}
              </button>
            </div>

            <div className="border-t-2 border-b-2 border-ink divide-y divide-hairline-strong">
              {SCHEDULE_CONTENT.days.map((day, idx) => {
                const isOpen = !!openDays[day.dayCode];
                const panelId = `schedule-panel-${idx}`;
                const triggerId = `schedule-trigger-${idx}`;

                return (
                  <div
                    key={day.dayCode}
                    className={
                      day.isHighlight
                        ? 'bg-crimson/[0.06]'
                        : 'bg-transparent'
                    }
                  >
                    <button
                      id={triggerId}
                      type="button"
                      onClick={() => toggleDay(day.dayCode)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="w-full min-h-[68px] py-4 sm:py-5 px-2 sm:px-4 flex items-center justify-between gap-3 text-left hover:bg-parchment/55 transition-colors cursor-pointer"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-6 min-w-0">
                        <div className="inline-flex items-baseline gap-3 shrink-0">
                          <span
                            className={`font-display italic font-bold text-3xl sm:text-4xl leading-none w-11 ${
                              day.isHighlight ? 'text-crimson' : 'text-amber'
                            }`}
                          >
                            0{idx + 1}
                          </span>
                          <span className="font-mono text-xs sm:text-sm font-bold text-ink w-16">
                            {day.dateLabel}
                          </span>
                          {day.isHighlight && (
                            <span className="font-mono text-[10px] font-bold tracking-[0.16em] bg-crimson text-parchment px-2.5 py-0.5 chamfer-sm">
                              MAIN BATTLE
                            </span>
                          )}
                        </div>

                        <span className="font-mincho text-lg sm:text-xl font-extrabold text-ink leading-snug">
                          {day.title}
                        </span>
                      </div>

                      <span
                        className={`w-9 h-9 border border-ink/40 inline-flex items-center justify-center shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180 bg-ink text-parchment' : 'bg-parchment text-ink'
                        }`}
                        aria-hidden="true"
                      >
                        <ChevronDown size={16} strokeWidth={1.5} />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={triggerId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-2 sm:px-4 pb-5 pt-1 sm:pl-[148px]">
                            <p className="text-sm sm:text-base leading-[1.9] text-ink/85 max-w-3xl">
                              {day.description}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Part 2: Open Vertical Roadmap (Left) × Bound Zine Book Object (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Overall Roadmap (6 cols, open timeline without card boxes) */}
          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="flex items-center gap-2.5 mb-8">
              <OctagramIcon size={15} className="text-crimson" filled />
              <h3 className="font-mincho text-2xl sm:text-3xl font-extrabold text-ink">
                {SCHEDULE_CONTENT.roadmapSubheading}
              </h3>
            </div>

            <div className="relative pl-6 sm:pl-8 border-l-2 border-ink/40 space-y-7">
              {SCHEDULE_CONTENT.roadmap.map((step) => (
                <div
                  key={step.period}
                  className={`relative ${
                    step.isCurrentTrip
                      ? 'bg-parchment border-l-4 border-l-crimson p-4 sm:p-5 shadow-[5px_5px_0px_rgba(140,29,24,0.14)]'
                      : 'py-1'
                  }`}
                >
                  <span
                    className={`absolute ${
                      step.isCurrentTrip ? 'top-6 -left-[33px] sm:-left-[41px]' : 'top-2 -left-[29px] sm:-left-[37px]'
                    } w-3 h-3 rotate-45 border ${
                      step.isCurrentTrip
                        ? 'bg-crimson border-crimson'
                        : 'bg-aged border-ink'
                    }`}
                    aria-hidden="true"
                  />

                  <span
                    className={`block font-mono text-xs sm:text-sm font-bold tracking-[0.16em] mb-1 ${
                      step.isCurrentTrip ? 'text-crimson' : 'text-amber'
                    }`}
                  >
                    {step.period}
                  </span>
                  <p
                    className={`text-sm sm:text-base leading-[1.8] ${
                      step.isCurrentTrip
                        ? 'font-mincho font-extrabold text-ink text-lg sm:text-xl'
                        : 'text-ink/90'
                    }`}
                  >
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Zine Anthology Book Cover Object (6 cols — Heroic use of DoubleBorderCard!) */}
          <Reveal delay={0.14} className="lg:col-span-6">
            <DoubleBorderCard
              accent="brass"
              className="bg-parchment shadow-[10px_10px_0px_rgba(42,33,28,0.14)]"
              innerClassName="p-6 sm:p-9"
            >
              <div className="flex items-start justify-between gap-3 pb-4 mb-6 border-b border-hairline-strong">
                <div>
                  <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-amber uppercase block mb-1">
                    {SCHEDULE_CONTENT.zineCode}
                  </span>
                  <h3 className="font-mincho text-2xl sm:text-3xl font-extrabold text-ink">
                    {SCHEDULE_CONTENT.zineSubheading}
                  </h3>
                </div>
                <span className="font-display italic font-bold text-2xl text-brass select-none">
                  Vol. 1
                </span>
              </div>

              {/* Large Frameless Cutout Zine Mockup Illustration */}
              <SmartImage
                asset={SCHEDULE_CONTENT.zineImage}
                aspectClass="aspect-[16/11]"
                variant="cutout"
                backdrop="medallion"
                className="max-w-[420px] mx-auto mb-5"
                imgClassName="scale-[1.18] sm:scale-[1.22]"
              />

              <div className="divide-y divide-hairline border-t border-b border-hairline-strong">
                {SCHEDULE_CONTENT.zineChapters.map((ch) => (
                  <div key={ch.chapter} className="py-3.5">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs font-bold text-crimson shrink-0">
                        {ch.chapter}
                      </span>
                      <h4 className="font-mincho text-base sm:text-lg font-extrabold text-ink">
                        {ch.title}
                      </h4>
                    </div>
                    <p className="mt-1 pl-12 text-xs sm:text-[13px] leading-relaxed text-sepia">
                      {ch.subtitle}
                    </p>
                  </div>
                ))}
              </div>
            </DoubleBorderCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
