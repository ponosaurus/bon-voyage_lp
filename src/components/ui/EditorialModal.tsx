import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { NoticeModalSpec } from '../../data/content';
import { DoubleBorderCard } from './DoubleBorderCard';
import { OctagramIcon } from './OctagramIcon';
import { SharpButton } from './SharpButton';

interface EditorialModalProps {
  notice: NoticeModalSpec | null;
  onClose: () => void;
}

/**
 * Zero border-radius editorial notice popup for pre-release external links
 * (Before voting period / Instagram account preparation notice).
 */
export const EditorialModal: React.FC<EditorialModalProps> = ({ notice, onClose }) => {
  useEffect(() => {
    if (!notice) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [notice, onClose]);

  return (
    <AnimatePresence>
      {notice && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="editorial-modal-title"
        >
          {/* Sepia Ink Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-ink/65 backdrop-blur-xs"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Sharp Zero-Radius Notice Plate */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-[520px]"
          >
            <DoubleBorderCard
              accent={notice.accent}
              className="bg-parchment shadow-[12px_12px_0px_rgba(42,33,28,0.35)]"
              innerClassName="p-0"
            >
              {/* Top Stamp Header Bar */}
              <div
                className={`px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3 text-parchment ${
                  notice.accent === 'crimson' ? 'bg-crimson' : 'bg-amber'
                }`}
              >
                <div className="inline-flex items-center gap-2 min-w-0">
                  <OctagramIcon size={14} className="text-parchment shrink-0" filled />
                  <span className="font-mono text-[10px] sm:text-[11px] font-bold tracking-[0.18em] uppercase truncate">
                    {notice.badge}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="ポップアップを閉じる"
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] -my-1.5 -mr-2 text-parchment/90 hover:text-parchment hover:bg-ink/20 transition-colors cursor-pointer"
                >
                  <X size={18} strokeWidth={1.5} />
                </button>
              </div>

              {/* Notice Body */}
              <div className="p-6 sm:p-8 islamic-lattice-subtle">
                <h3
                  id="editorial-modal-title"
                  className="font-mincho text-xl sm:text-2xl font-extrabold leading-[1.38] text-ink pb-4 mb-4 border-b border-hairline-strong"
                >
                  {notice.title}
                </h3>

                <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.9] text-ink/90">
                  {notice.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                {notice.subNote && (
                  <p className="mt-5 p-3.5 bg-aged border-l-2 border-amber text-xs sm:text-[13px] leading-[1.8] text-sepia">
                    {notice.subNote}
                  </p>
                )}

                <div className="mt-7 pt-5 border-t border-hairline flex justify-end">
                  <SharpButton
                    onClick={onClose}
                    variant={notice.accent === 'crimson' ? 'primary' : 'amber'}
                    size="md"
                    className="w-full sm:w-auto min-w-[160px]"
                  >
                    <span>{notice.closeLabel}</span>
                  </SharpButton>
                </div>
              </div>
            </DoubleBorderCard>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
