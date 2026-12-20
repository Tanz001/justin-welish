import React from 'react';

interface SectionEyebrowProps {
  index: string;
  label: string;
  tone?: 'light' | 'dark';
}

export const SectionEyebrow: React.FC<SectionEyebrowProps> = ({
  index,
  label,
  tone = 'light',
}) => {
  const isDark = tone === 'dark';
  return (
    <div
      className={`flex items-center gap-3 text-xs font-medium tracking-[0.14em] uppercase ${
        isDark ? 'text-[#D5B878]' : 'text-[#85652A]'
      }`}
    >
      <span className="tabular-nums">{index}</span>
      <span
        aria-hidden="true"
        className={`h-[1px] w-8 ${isDark ? 'bg-[#D5B878]/50' : 'bg-[#B08D4A]/60'}`}
      />
      <span>{label}</span>
    </div>
  );
};
