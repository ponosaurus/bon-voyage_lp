import React from 'react';

interface OctagramIconProps {
  size?: number;
  className?: string;
  filled?: boolean;
  innerDot?: boolean;
}

/**
 * Rub el Hizb (۞) — Eight-pointed Islamic star formed by two overlapping squares.
 * Strictly geometric, zero rounded shapes.
 */
export const OctagramIcon: React.FC<OctagramIconProps> = ({
  size = 16,
  className = 'text-brass',
  filled = false,
  innerDot = true,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block shrink-0 ${className}`}
      aria-hidden="true"
    >
      <rect
        x="5"
        y="5"
        width="14"
        height="14"
        fill={filled ? 'currentColor' : 'none'}
        fillOpacity={filled ? 0.14 : 0}
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <rect
        x="5"
        y="5"
        width="14"
        height="14"
        transform="rotate(45 12 12)"
        fill={filled ? 'currentColor' : 'none'}
        fillOpacity={filled ? 0.14 : 0}
        stroke="currentColor"
        strokeWidth="1.25"
      />
      {innerDot && (
        <rect
          x="10.25"
          y="10.25"
          width="3.5"
          height="3.5"
          transform="rotate(45 12 12)"
          fill="currentColor"
        />
      )}
    </svg>
  );
};
