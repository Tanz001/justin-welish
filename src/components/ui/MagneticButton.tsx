import React, { useRef } from 'react';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'ink' | 'gold' | 'cream' | 'outline-ink' | 'outline-cream';
  size?: 'sm' | 'md' | 'lg';
  cursorLabel?: string;
  children: React.ReactNode;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  variant = 'ink',
  size = 'md',
  cursorLabel,
  className = '',
  children,
  onMouseMove,
  onMouseLeave,
  ...props
}) => {
  const ref = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (el && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate3d(${x * 0.16}px, ${y * 0.2}px, 0)`;
    }
    onMouseMove?.(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (el) {
      el.style.transform = 'translate3d(0, 0, 0)';
    }
    onMouseLeave?.(e);
  };

  const sizeStyles = {
    sm: 'px-4 py-2.5 text-sm',
    md: 'px-6 py-3.5 text-sm',
    lg: 'px-8 py-4 text-base',
  }[size];

  const variantStyles = {
    ink: 'bg-[#141414] text-[#FAF3E8] border border-[#141414] hover:text-[#141414]',
    gold: 'bg-[#B08D4A] text-[#141414] border border-[#B08D4A] hover:text-[#FAF3E8]',
    cream: 'bg-[#FAF3E8] text-[#141414] border border-[#FAF3E8] hover:text-[#141414]',
    'outline-ink': 'bg-transparent text-[#141414] border border-[#141414]/25 hover:border-[#B08D4A] hover:text-[#141414]',
    'outline-cream': 'bg-transparent text-[#F6EFE2] border border-[#F6EFE2]/35 hover:border-[#D5B878] hover:text-[#141414]',
  }[variant];

  const fillStyles = {
    ink: 'bg-[#B08D4A]',
    gold: 'bg-[#141414]',
    cream: 'bg-[#D5B878]',
    'outline-ink': 'bg-[#EFE4D2]',
    'outline-cream': 'bg-[#D5B878]',
  }[variant];

  return (
    <button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor={cursorLabel}
      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium whitespace-nowrap shrink-0 transition-[transform,color,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none ${sizeStyles} ${variantStyles} ${className}`}
      {...props}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 translate-y-full rounded-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 ${fillStyles}`}
      />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  );
};
