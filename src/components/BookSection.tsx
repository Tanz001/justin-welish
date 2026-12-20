import React, { useRef, useState } from 'react';
import { SectionEyebrow } from './ui/SectionEyebrow';
import { EmailCaptureForm } from './ui/EmailCaptureForm';

export const BookSection: React.FC = () => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 6, ry: -18 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -y * 16 + 4,
      ry: x * 28 - 14,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 6, ry: -18 });
  };

  return (
    <section
      id="book"
      className="relative overflow-x-clip bg-[#FAF3E8] border-t border-[#141414]/10 py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Left: Realistic CSS 3D hardcover book mockup */}
          <div
            ref={wrapRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            data-cursor="Tilt"
            className="lg:col-span-5 flex items-center justify-center py-6"
          >
            <div className="book-float" style={{ perspective: '1400px' }}>
              <div
                className="relative h-[370px] w-[262px] sm:h-[420px] sm:w-[298px] transition-transform duration-300 ease-out"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                }}
              >
                {/* Ground shadow beneath book */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-10 left-4 right-2 h-8 rounded-full bg-[#141414]/22 blur-xl"
                  style={{ transform: 'rotateX(75deg)' }}
                />

                {/* Back cover */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-r-md bg-[#1D281B]"
                  style={{ transform: 'translateZ(-36px)' }}
                />

                {/* Paper pages edge (right side) */}
                <div
                  aria-hidden="true"
                  className="book-pages absolute top-[5px] bottom-[5px] right-0 w-[34px]"
                  style={{
                    transform: 'rotateY(90deg) translateZ(17px) translateX(17px)',
                    transformOrigin: 'right center',
                  }}
                />

                {/* Spine (left side) */}
                <div
                  aria-hidden="true"
                  className="book-cloth absolute top-0 bottom-0 left-0 flex w-[36px] flex-col items-center justify-between border-r border-[#D5B878]/20 py-7"
                  style={{
                    transform: 'rotateY(-90deg) translateZ(18px)',
                    transformOrigin: 'center center',
                    left: '-18px',
                  }}
                >
                  <span className="font-display text-[11px] tracking-[0.22em] text-[#D5B878] [writing-mode:vertical-rl] rotate-180">
                    JUSTIN WELSH
                  </span>
                  <span className="font-display text-xs italic tracking-[0.06em] text-[#F6EFE2] [writing-mode:vertical-rl] rotate-180">
                    More Saturdays
                  </span>
                  <span className="text-[10px] text-[#D5B878]/85">tse.</span>
                </div>

                {/* Front cover */}
                <div
                  className="book-cloth absolute inset-0 flex flex-col justify-between rounded-r-md border border-[#D5B878]/30 p-7 sm:p-9 shadow-[inset_6px_0_14px_rgba(0,0,0,0.28)]"
                  style={{ transform: 'translateZ(0px)' }}
                >
                  {/* Subtle embossed hinge groove */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 bottom-0 left-3.5 w-[1px] bg-[#141414]/40"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 bottom-0 left-4 w-[1px] bg-[#F6EFE2]/8"
                  />

                  {/* Decorative gold frame hairline */}
                  <div className="relative z-10 flex h-full flex-col justify-between border border-[#D5B878]/35 px-4 py-6 text-center">
                    <p className="text-[10px] font-medium tracking-[0.26em] uppercase text-[#D5B878]">
                      Justin Welsh
                    </p>

                    <div className="space-y-4">
                      <h3 className="font-display text-[2.35rem] sm:text-[2.7rem] font-normal leading-[0.98] tracking-[-0.03em] text-[#D5B878]">
                        More
                        <br />
                        <span className="italic font-light">Saturdays</span>
                      </h3>
                      <div className="mx-auto h-[1px] w-10 bg-[#D5B878]/55" />
                      <p className="text-[10.5px] leading-[1.5] text-[#F6EFE2]/82">
                        A Collection of Mostly Sensible Lessons About Making Money, Doing Good
                        Work, and Enjoying Your Life
                      </p>
                    </div>

                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#D5B878]/80 tabular-nums">
                      Coming 2027
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Editorial copy + waitlist capture */}
          <div className="lg:col-span-7 space-y-6">
            <SectionEyebrow index="08" label="The book · Coming 2027" />

            <h2 className="font-display text-[clamp(2.3rem,4.5vw,4rem)] font-normal leading-[1.04] tracking-[-0.03em] text-[#141414] [text-wrap:balance]">
              More <span className="italic font-light text-[#85652A]">Saturdays.</span>
            </h2>

            <p className="font-display text-lg sm:text-xl italic leading-[1.5] text-[#2F3E2C] max-w-xl">
              A Collection of Mostly Sensible Lessons About Making Money, Doing Good Work, and
              Enjoying Your Life.
            </p>

            <p className="max-w-xl text-base leading-[1.7] text-[#4A453C]">
              Everything I’ve learned from leaving burnout behind and spending seven years running
              a business of one—distilled into short, honest chapters designed to be kept on your
              desk and reread when life gets noisy.
            </p>

            <div className="max-w-lg pt-3">
              <EmailCaptureForm
                source="book"
                buttonLabel="Notify me at launch"
                placeholder="you@domain.com"
                successTitle="You’re on the waitlist for More Saturdays."
                successBody="We’ll send a quiet note with early chapters and pre-order dates as 2027 approaches."
                helperText="No spam. Just launch updates and early excerpts ahead of 2027."
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
