import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HOW_IT_WORKS_STEPS } from '../data/content';
import { SectionEyebrow } from './ui/SectionEyebrow';

gsap.registerPlugin(ScrollTrigger);

export const HowItWorksSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const path = pathRef.current;
    if (!section || !path) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const length = path.getTotalLength();
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

      gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top 68%',
          end: 'bottom 68%',
          scrub: 0.7,
        },
      });

      gsap.fromTo(
        section.querySelectorAll('.step-card'),
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 72%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="How it works"
      className="bg-[#EFE4D2]/50 border-t border-[#141414]/10 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-4">
            <SectionEyebrow index="04" label="How it works" />
            <h2 className="font-display text-[clamp(2.1rem,4vw,3.4rem)] font-normal leading-[1.08] tracking-[-0.03em] text-[#141414]">
              Read. Build. <span className="italic font-light text-[#85652A]">Compound.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-[1.6] text-[#4A453C]">
            No shortcuts or overnight hacks. Just a steady weekly rhythm that pays off over years.
          </p>
        </div>

        {/* Drawing SVG connecting line (desktop) */}
        <div className="relative mt-14 sm:mt-16">
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 60"
            fill="none"
            className="hidden md:block w-full h-14 overflow-visible mb-2"
            preserveAspectRatio="none"
          >
            <path
              d="M 40 30 Q 320 4, 600 30 T 1160 30"
              stroke="rgba(20,20,20,0.12)"
              strokeWidth="1.5"
              strokeDasharray="4 6"
            />
            <path
              ref={pathRef}
              d="M 40 30 Q 320 4, 600 30 T 1160 30"
              stroke="#B08D4A"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <div
                key={step.number}
                className="step-card flex flex-col border-t border-[#141414]/15 pt-7"
              >
                <span className="text-xs font-medium tracking-[0.16em] text-[#85652A] tabular-nums">
                  {step.number}
                </span>
                <h3 className="mt-4 font-display text-3xl sm:text-[2.1rem] font-normal tracking-[-0.025em] text-[#141414]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-xs font-medium tracking-[0.06em] uppercase text-[#6A6357]">
                  {step.subtitle}
                </p>
                <p className="mt-4 text-sm sm:text-[0.95rem] leading-[1.68] text-[#4A453C]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
