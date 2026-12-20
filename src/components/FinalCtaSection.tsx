import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EmailCaptureForm } from './ui/EmailCaptureForm';

gsap.registerPlugin(ScrollTrigger);

export const FinalCtaSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const accentRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const accent = accentRef.current;
    if (!section || !accent) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const len = accent.getTotalLength();
      gsap.set(accent, { strokeDasharray: len, strokeDashoffset: len });

      gsap.to(accent, {
        strokeDashoffset: 0,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 72%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="final-cta"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#2F3E2C] text-[#F6EFE2] py-24 sm:py-32 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D5B878]/14"
      />

      <div className="relative z-10 mx-auto max-w-[1040px] px-5 sm:px-8 lg:px-12 text-center">
        <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#D5B878]">
          The Saturday Essay · Free weekly edition
        </p>

        <h2 className="mt-6 font-display text-[clamp(2.85rem,7vw,6.25rem)] font-normal leading-[0.98] tracking-[-0.035em] text-[#F6EFE2] [text-wrap:balance]">
          More Saturdays.
          <br />
          <span className="relative inline-block italic font-light text-[#D5B878]">
            Starting this one.
            <svg
              viewBox="0 0 420 22"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none mx-auto -mt-1 w-full h-4 overflow-visible"
            >
              <path
                ref={accentRef}
                d="M4 14C120 4 290 3 416 12"
                stroke="#D5B878"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h2>

        <p className="mx-auto mt-7 max-w-xl text-base sm:text-lg leading-[1.68] text-[#D5CBB8]">
          Join 200,000+ readers getting one calm, practical essay every Saturday at 8:15 a.m. ET—plus
          three free guides the moment you subscribe.
        </p>

        <div className="mx-auto mt-10 max-w-xl text-left">
          <EmailCaptureForm
            source="final-cta"
            theme="dark"
            size="lg"
            buttonLabel="Subscribe free"
            placeholder="Enter your email address"
            helperText="Five minutes, no noise. Unsubscribe in one click anytime."
          />
        </div>
      </div>
    </section>
  );
};
