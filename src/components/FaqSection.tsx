import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { FAQ_CONTENT } from '../data/content';
import { OctagramIcon } from './ui/OctagramIcon';
import { Reveal } from './ui/Reveal';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="scroll-mt-16 py-20 sm:py-28 bg-parchment">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Asymmetric Sticky Magazine Back-Matter Index */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Giant Q&A Display Heading (4 cols) */}
          <Reveal className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="inline-flex items-center gap-2 mb-2">
              <OctagramIcon size={14} className="text-crimson" filled />
              <span className="font-mono text-xs font-bold tracking-[0.22em] text-amber uppercase">
                {FAQ_CONTENT.code}
              </span>
            </div>

            <div
              className="font-display italic font-bold text-[68px] sm:text-[88px] lg:text-[96px] leading-[0.84] text-crimson select-none"
              aria-hidden="true"
            >
              Q&amp;A
            </div>

            <h2 className="mt-3 font-mincho text-2xl sm:text-3xl font-extrabold text-ink">
              {FAQ_CONTENT.heading}
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] leading-[1.85] text-sepia">
              {FAQ_CONTENT.subheading}
            </p>
          </Reveal>

          {/* Right Frameless Hairline Accordion Index (8 cols) */}
          <Reveal delay={0.08} className="lg:col-span-8">
            <div className="border-t-2 border-ink divide-y divide-hairline-strong border-b">
              {FAQ_CONTENT.items.map((item, idx) => {
                const isOpen = openIndex === idx;
                const panelId = `faq-panel-${item.num}`;
                const triggerId = `faq-trigger-${item.num}`;

                return (
                  <div key={item.num} className="py-1">
                    <h3>
                      <button
                        id={triggerId}
                        type="button"
                        onClick={() => handleToggle(idx)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="w-full min-h-[64px] py-4 sm:py-5 flex items-start sm:items-center justify-between gap-4 text-left group cursor-pointer"
                      >
                        <span className="flex items-start gap-3.5 sm:gap-5">
                          <span className="font-mono text-sm sm:text-base font-bold text-crimson shrink-0 mt-0.5">
                            {item.num}.
                          </span>
                          <span className="font-mincho text-base sm:text-xl font-extrabold leading-[1.5] text-ink group-hover:text-crimson transition-colors">
                            {item.question}
                          </span>
                        </span>

                        <span
                          className={`w-8 h-8 border inline-flex items-center justify-center shrink-0 mt-0.5 sm:mt-0 transition-colors ${
                            isOpen
                              ? 'border-crimson bg-crimson text-parchment'
                              : 'border-ink/35 bg-transparent text-ink group-hover:border-crimson'
                          }`}
                          aria-hidden="true"
                        >
                          {isOpen ? (
                            <Minus size={15} strokeWidth={1.5} />
                          ) : (
                            <Plus size={15} strokeWidth={1.5} />
                          )}
                        </span>
                      </button>
                    </h3>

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
                          <div className="pb-6 pt-1 pl-8 sm:pl-11 pr-4">
                            <p className="text-sm sm:text-base leading-[1.95] text-sepia">
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
