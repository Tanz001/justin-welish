import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EmailCaptureForm } from './ui/EmailCaptureForm';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  ready: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ ready }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const bgShapeRef = useRef<HTMLDivElement>(null);
  const underlineRef = useRef<SVGPathElement>(null);
  const [maskMode, setMaskMode] = useState<'arch' | 'circle'>('arch');

  useEffect(() => {
    if (!ready) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const section = sectionRef.current;
    if (!section || reduced) {
      if (underlineRef.current) {
        gsap.set(underlineRef.current, { strokeDashoffset: 0 });
      }
      return;
    }

    const ctx = gsap.context(() => {
      // Masked line-by-line headline entrance
      const lines = section.querySelectorAll('.hero-line-inner');
      gsap.fromTo(
        lines,
        { yPercent: 112, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.11,
          ease: 'expo.out',
          delay: 0.05,
        }
      );

      // Gold SVG underline draw beneath italic word
      if (underlineRef.current) {
        const len = underlineRef.current.getTotalLength();
        gsap.set(underlineRef.current, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(underlineRef.current, {
          strokeDashoffset: 0,
          duration: 0.9,
          delay: 0.62,
          ease: 'power3.out',
        });
      }

      // Stagger supporting hero copy & form
      gsap.fromTo(
        section.querySelectorAll('.hero-fade'),
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.09,
          delay: 0.25,
          ease: 'power3.out',
        }
      );

      // Portrait frame subtle reveal
      gsap.fromTo(
        portraitWrapRef.current,
        { y: 28, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.0,
          delay: 0.18,
          ease: 'expo.out',
        }
      );

      // Gentle scroll parallax on portrait & background ring
      gsap.to(bgShapeRef.current, {
        yPercent: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(portraitWrapRef.current, {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#FAF3E8] pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      {/* Subtle architectural background geometry (parallax) */}
      <div
        ref={bgShapeRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-[520px] w-[520px] rounded-full border border-[#B08D4A]/18 bg-[#EFE4D2]/35"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Headline, subhead, inline signup */}
          <div className="lg:col-span-7 space-y-7 sm:space-y-8">
            <div className="hero-fade flex items-center gap-3 text-xs font-medium tracking-[0.15em] uppercase text-[#85652A]">
              <span>Writer &amp; Entrepreneur</span>
              <span aria-hidden="true" className="h-[1px] w-10 bg-[#B08D4A]/60" />
              <span className="text-[#6A6357] normal-case tracking-normal text-xs">
                Est. 2019 · Solo Business
              </span>
            </div>

            <h1 className="font-display text-[clamp(2.85rem,6.4vw,5.75rem)] font-normal leading-[0.98] tracking-[-0.035em] text-[#141414] [text-wrap:balance]">
              <span className="block overflow-hidden pb-1">
                <span className="hero-line-inner block">Build a business</span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span className="hero-line-inner block">
                  that{' '}
                  <span className="relative inline-block italic font-light text-[#85652A] pr-1">
                    fits
                    <svg
                      viewBox="0 0 120 18"
                      fill="none"
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-1 left-0 w-full h-3 overflow-visible"
                    >
                      <path
                        ref={underlineRef}
                        d="M2 12C34 4 78 3 118 10"
                        stroke="#B08D4A"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>{' '}
                  your life.
                </span>
              </span>
            </h1>

            <p className="hero-fade max-w-xl text-base sm:text-lg lg:text-[1.18rem] leading-[1.65] text-[#4A453C]">
              I write <strong className="font-medium text-[#141414]">The Saturday Essay</strong> for
              200,000+ ambitious people living and working on their own terms.
            </p>

            <div className="hero-fade max-w-lg pt-1">
              <EmailCaptureForm
                source="hero"
                buttonLabel="Join free"
                placeholder="Enter your email address"
                helperText="Free. One essay every Saturday at 8:15 a.m. ET. Unsubscribe anytime."
              />
            </div>

            {/* Quiet scroll indicator */}
            <div className="hero-fade hidden lg:flex items-center gap-4 pt-6">
              <div className="relative h-10 w-[1px] bg-[#141414]/15 overflow-hidden">
                <span className="scroll-cue-line absolute inset-0 bg-[#B08D4A]" />
              </div>
              <span className="text-xs tracking-[0.12em] uppercase text-[#6A6357]">
                Scroll to read the essay index
              </span>
            </div>
          </div>

          {/* Right column: Editorial portrait slot with circular/arch mask toggle + proof callouts */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
            <div ref={portraitWrapRef} className="relative w-full max-w-[420px]">
              {/* Frame corner hairlines */}
              <div className="relative">
                <div
                  className={`relative w-full overflow-hidden border border-[#141414]/14 bg-[#EFE4D2] slot-hatch transition-[border-radius,aspect-ratio] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    maskMode === 'circle' ? 'rounded-full aspect-square' : 'rounded-t-[210px] rounded-b-2xl aspect-[4/5]'
                  }`}
                >
                  {/* Bespoke editorial SVG portrait silhouette placeholder */}
                  <div className="absolute inset-0 bg-gradient-to-b from-[#F5ECDE] via-[#EFE4D2] to-[#E2D3BA]" />
                  <svg
                    viewBox="0 0 400 500"
                    fill="none"
                    className="relative z-10 h-full w-full"
                    role="img"
                    aria-label="Editorial portrait image slot for Justin Welsh"
                  >
                    {/* Subtle framing arcs */}
                    <circle cx="200" cy="215" r="142" stroke="#B08D4A" strokeOpacity="0.32" strokeWidth="0.9" />
                    <circle cx="200" cy="215" r="176" stroke="#141414" strokeOpacity="0.08" strokeWidth="0.8" />
                    <line x1="200" y1="24" x2="200" y2="476" stroke="#141414" strokeOpacity="0.06" strokeDasharray="3 5" />
                    <line x1="40" y1="215" x2="360" y2="215" stroke="#141414" strokeOpacity="0.06" strokeDasharray="3 5" />

                    {/* Abstract minimal author silhouette */}
                    <path
                      d="M96 472C108 386 146 340 200 340C254 340 292 386 304 472"
                      fill="#2F3E2C"
                      fillOpacity="0.14"
                      stroke="#2F3E2C"
                      strokeOpacity="0.35"
                      strokeWidth="1.2"
                    />
                    <ellipse
                      cx="200"
                      cy="208"
                      rx="58"
                      ry="72"
                      fill="#2F3E2C"
                      fillOpacity="0.1"
                      stroke="#2F3E2C"
                      strokeOpacity="0.38"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M174 342L200 392L226 342"
                      stroke="#B08D4A"
                      strokeOpacity="0.55"
                      strokeWidth="1.2"
                    />
                  </svg>

                  {/* Explicit image slot caption overlay */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center justify-end bg-gradient-to-t from-[#141414]/12 via-transparent to-transparent px-6 pb-8 text-center">
                    <span className="font-display text-lg italic text-[#141414]/80">
                      Justin Welsh
                    </span>
                    <span className="mt-1 text-[11px] tracking-[0.12em] uppercase text-[#4A453C]">
                      Portrait slot · Replace with editorial photo
                    </span>
                  </div>
                </div>

                {/* Floating glass proof callouts */}
                <div className="mt-4 lg:mt-0 lg:absolute lg:-left-10 lg:top-[18%] rounded-xl border border-[#141414]/10 bg-[#FAF3E8]/85 px-4 py-3 backdrop-blur-md shadow-[0_12px_32px_rgba(20,20,20,0.06)]">
                  <p className="font-display text-xl font-medium leading-none text-[#141414] tabular-nums">
                    200K+
                  </p>
                  <p className="mt-1 text-[11px] text-[#4A453C] whitespace-nowrap">
                    Weekly readers
                  </p>
                </div>

                <div className="mt-2.5 lg:mt-0 lg:absolute lg:-right-6 lg:top-[48%] rounded-xl border border-[#141414]/10 bg-[#FAF3E8]/85 px-4 py-3 backdrop-blur-md shadow-[0_12px_32px_rgba(20,20,20,0.06)]">
                  <p className="font-display text-xl font-medium leading-none text-[#2F3E2C] tabular-nums">
                    51%
                  </p>
                  <p className="mt-1 text-[11px] text-[#4A453C] whitespace-nowrap">
                    Avg. open rate
                  </p>
                </div>

                <div className="mt-2.5 lg:mt-0 lg:absolute lg:-left-6 lg:bottom-[14%] rounded-xl border border-[#B08D4A]/30 bg-[#2F3E2C]/92 px-4 py-3 backdrop-blur-md shadow-[0_14px_36px_rgba(20,20,20,0.12)]">
                  <p className="font-display text-xl font-medium leading-none text-[#D5B878] tabular-nums">
                    $15M
                  </p>
                  <p className="mt-1 text-[11px] text-[#F6EFE2]/85 whitespace-nowrap">
                    One-person business
                  </p>
                </div>
              </div>

              {/* Clean frame mask toggle (functional control as requested) */}
              <div className="mt-5 flex items-center justify-between border-t border-[#141414]/10 pt-3">
                <span className="text-xs italic font-display text-[#6A6357]">
                  Fig. 01 — Studio portrait plate
                </span>
                <div
                  role="group"
                  aria-label="Portrait frame shape"
                  className="inline-flex items-center gap-1 rounded-lg bg-[#EFE4D2] p-0.5"
                >
                  <button
                    type="button"
                    onClick={() => setMaskMode('arch')}
                    data-cursor="Toggle"
                    className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap ${
                      maskMode === 'arch'
                        ? 'bg-[#FAF3E8] text-[#141414] shadow-sm'
                        : 'text-[#6A6357] hover:text-[#141414]'
                    }`}
                  >
                    Arch
                  </button>
                  <button
                    type="button"
                    onClick={() => setMaskMode('circle')}
                    data-cursor="Toggle"
                    className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap ${
                      maskMode === 'circle'
                        ? 'bg-[#FAF3E8] text-[#141414] shadow-sm'
                        : 'text-[#6A6357] hover:text-[#141414]'
                    }`}
                  >
                    Circle
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
