import React from 'react';

interface DoubleBorderCardProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  accent?: 'default' | 'brass' | 'amber' | 'crimson';
  interactive?: boolean;
  cornerMarks?: boolean;
  as?: 'div' | 'article' | 'section';
}

const INNER_BORDER_MAP = {
  default: 'border-hairline',
  brass: 'border-brass/50',
  amber: 'border-amber/45',
  crimson: 'border-crimson/45',
} as const;

const CORNER_COLOR_MAP = {
  default: 'border-brass/60',
  brass: 'border-brass',
  amber: 'border-amber',
  crimson: 'border-crimson',
} as const;

/**
 * Editorial bookbinding-style Double Border container.
 * Reserved exclusively for special bound elements (Zine TOC & Closing Invitation).
 */
export const DoubleBorderCard: React.FC<DoubleBorderCardProps> = ({
  children,
  className = 'bg-parchment',
  innerClassName = 'p-6 sm:p-8',
  accent = 'default',
  interactive = false,
  cornerMarks = true,
  as: Tag = 'div',
}) => {
  return (
    <Tag
      className={`relative border border-hairline-strong p-[4px] transition-colors duration-300 ${
        interactive ? 'group hover:border-crimson/60' : ''
      } ${className}`}
    >
      <div
        className={`relative h-full w-full border ${INNER_BORDER_MAP[accent]} transition-colors duration-300 ${
          interactive ? 'group-hover:border-brass' : ''
        } ${innerClassName}`}
      >
        {cornerMarks && (
          <>
            <span
              className={`pointer-events-none absolute top-0 left-0 w-2.5 h-2.5 border-t border-l ${CORNER_COLOR_MAP[accent]}`}
              aria-hidden="true"
            />
            <span
              className={`pointer-events-none absolute top-0 right-0 w-2.5 h-2.5 border-t border-r ${CORNER_COLOR_MAP[accent]}`}
              aria-hidden="true"
            />
            <span
              className={`pointer-events-none absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l ${CORNER_COLOR_MAP[accent]}`}
              aria-hidden="true"
            />
            <span
              className={`pointer-events-none absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r ${CORNER_COLOR_MAP[accent]}`}
              aria-hidden="true"
            />
          </>
        )}
        {children}
      </div>
    </Tag>
  );
};
