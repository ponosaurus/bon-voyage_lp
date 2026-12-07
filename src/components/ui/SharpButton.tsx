import React from 'react';

interface SharpButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'amber';
  size?: 'sm' | 'md' | 'lg';
  external?: boolean;
  chamfer?: boolean;
  className?: string;
  ariaLabel?: string;
}

/**
 * Zero border-radius editorial CTA button with sharp left-to-right ink wipe on hover.
 * Enforces >= 44px touch target height for mobile usability.
 */
export const SharpButton: React.FC<SharpButtonProps> = ({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  external = false,
  chamfer = false,
  className = '',
  ariaLabel,
}) => {
  const sizeClasses = {
    sm: 'min-h-[44px] px-4 py-2 text-xs tracking-wider',
    md: 'min-h-[48px] px-6 py-3 text-sm tracking-wider',
    lg: 'min-h-[56px] px-8 py-3.5 text-sm sm:text-base tracking-widest',
  }[size];

  const variantClasses = {
    primary:
      'bg-crimson text-parchment border border-crimson hover:border-crimson-dark shadow-[4px_4px_0px_rgba(42,33,28,0.22)]',
    secondary:
      'bg-parchment/95 text-ink border border-ink/60 hover:text-parchment hover:border-ink',
    amber:
      'bg-parchment/80 text-amber border border-amber/70 hover:text-parchment hover:border-amber',
  }[variant];

  const wipeBg = {
    primary: 'bg-crimson-dark',
    secondary: 'bg-ink',
    amber: 'bg-amber',
  }[variant];

  const content = (
    <>
      <span
        className={`pointer-events-none absolute inset-0 origin-left scale-x-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 ${wipeBg}`}
        aria-hidden="true"
      />
      {variant === 'primary' && !chamfer && (
        <span
          className="pointer-events-none absolute inset-[3px] border border-parchment/25"
          aria-hidden="true"
        />
      )}
      <span className="relative z-10 inline-flex items-center justify-center gap-2.5 font-medium">
        {children}
      </span>
    </>
  );

  const sharedClasses = `group relative inline-flex items-center justify-center overflow-hidden select-none transition-colors duration-300 ${sizeClasses} ${variantClasses} ${
    chamfer ? 'chamfer-sm' : ''
  } ${className}`;

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        aria-label={ariaLabel}
        className={sharedClasses}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={`cursor-pointer ${sharedClasses}`}
    >
      {content}
    </button>
  );
};
