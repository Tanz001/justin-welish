import React from 'react';
import { MARQUEE_THEMES, TRUST_WORDMARKS } from '../data/content';

export const TrustBar: React.FC = () => {
  const repeatedMarks = [...TRUST_WORDMARKS, ...TRUST_WORDMARKS];
  const repeatedThemes = [...MARQUEE_THEMES, ...MARQUEE_THEMES];

  return (
    <section
      aria-label="Readership trust bar"
      className="bg-[#FAF3E8] border-y border-[#141414]/10"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-8 sm:py-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="shrink-0">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#6A6357]">
              Read by founders, creators and operators
            </p>
            <p className="mt-1 text-xs italic font-display text-[#85652A]">
              Placeholder wordmarks — replace with real reader companies
            </p>
          </div>

          <div className="marquee-shell relative w-full lg:max-w-[760px] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="marquee-track flex items-center gap-10 sm:gap-14">
              {repeatedMarks.map((mark, idx) => (
                <span
                  key={`${mark}-${idx}`}
                  className="font-display text-lg sm:text-xl tracking-[-0.02em] text-[#141414]/55 whitespace-nowrap shrink-0 transition-colors hover:text-[#141414]"
                >
                  {mark}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* One-line sponsor quote slot */}
        <div className="mt-7 border-t border-[#141414]/8 pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm">
          <p className="font-display italic text-[#4A453C]">
            “Replace with a one-line sponsor quote — the strongest weekly readership we’ve tested this year.”
          </p>
          <span className="text-xs text-[#6A6357] whitespace-nowrap shrink-0">
            Sponsor Partner · Replace attribution
          </span>
        </div>
      </div>

      {/* Subtle gold-accented theme ticker */}
      <div className="marquee-shell border-t border-[#B08D4A]/25 bg-[#EFE4D2]/55 py-3 overflow-hidden">
        <div className="marquee-track slow flex items-center gap-8">
          {repeatedThemes.map((theme, idx) => (
            <span
              key={`${theme}-${idx}`}
              className="flex items-center gap-8 text-xs font-medium tracking-[0.14em] uppercase text-[#4A453C] whitespace-nowrap shrink-0"
            >
              <span>{theme}</span>
              <span aria-hidden="true" className="text-[#B08D4A] font-display italic text-sm">
                &diams;
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
