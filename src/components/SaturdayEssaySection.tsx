import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { SAMPLE_ESSAYS, type EssaySample } from '../data/content';
import { SectionEyebrow } from './ui/SectionEyebrow';
import { AnimatedCounter } from './ui/AnimatedCounter';
import { EmailCaptureForm } from './ui/EmailCaptureForm';

gsap.registerPlugin(ScrollTrigger);

interface SaturdayEssaySectionProps {
  onSelectEssay: (essay: EssaySample) => void;
}

export const SaturdayEssaySection: React.FC<SaturdayEssaySectionProps> = ({
  onSelectEssay,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stack = stackRef.current;
    if (!section || !stack) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const cards = stack.querySelectorAll<HTMLElement>('.essay-fan-card');

      // Subtle scroll-driven fan spread across the sample issue stack
      cards.forEach((card, i) => {
        const offset = (i - 2) * 1.1;
        gsap.fromTo(
          card,
          {
            rotate: offset * 2.4,
            x: offset * 10,
            y: i * 18,
          },
          {
            rotate: 0,
            x: 0,
            y: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              end: 'top 42%',
              scrub: 0.7,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="essays"
      ref={sectionRef}
      className="relative bg-[#FAF3E8] border-t border-[#141414]/10 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left sticky editorial column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
            <SectionEyebrow index="02" label="The flagship newsletter" />

            <div className="space-y-5">
              <h2 className="font-display text-[clamp(2.25rem,4.2vw,3.8rem)] font-normal leading-[1.04] tracking-[-0.03em] text-[#141414] [text-wrap:balance]">
                The Saturday <span className="italic font-light text-[#85652A]">Essay.</span>
              </h2>
              <p className="text-base sm:text-lg leading-[1.68] text-[#4A453C]">
                One essay, every Saturday at 8:15 a.m. ET. Five minutes, no noise. Clear thinking on
                making money, doing good work, and enjoying your life.
              </p>
            </div>

            {/* Key stats grid with animated counters */}
            <div className="grid grid-cols-2 gap-x-8 gap-y-6 border-y border-[#141414]/12 py-7">
              <div>
                <p className="font-display text-3xl sm:text-4xl font-normal text-[#141414] leading-none">
                  <AnimatedCounter end={200000} suffix="+" />
                </p>
                <p className="mt-2 text-xs tracking-[0.04em] text-[#6A6357]">
                  Weekly readers
                </p>
              </div>
              <div>
                <p className="font-display text-3xl sm:text-4xl font-normal text-[#2F3E2C] leading-none">
                  <AnimatedCounter end={51} suffix="%" />
                </p>
                <p className="mt-2 text-xs tracking-[0.04em] text-[#6A6357]">
                  Average open rate
                </p>
              </div>
              <div>
                <p className="font-display text-3xl sm:text-4xl font-normal text-[#141414] leading-none">
                  <AnimatedCounter end={7} suffix=" yrs" />
                </p>
                <p className="mt-2 text-xs tracking-[0.04em] text-[#6A6357]">
                  Writing solo since 2019
                </p>
              </div>
              <div>
                <p className="font-display text-3xl sm:text-4xl font-normal text-[#85652A] leading-none">
                  <AnimatedCounter end={0} />
                </p>
                <p className="mt-2 text-xs tracking-[0.04em] text-[#6A6357]">
                  Employees or investors
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-medium text-[#141414]">
                Three free guides the moment you join.
              </p>
              <EmailCaptureForm
                source="essay"
                buttonLabel="Get Saturday Essay"
                placeholder="you@domain.com"
                helperText="One-Page Solopreneur Plan, Essay Checklist, and Offer Clarity Worksheet included free."
              />
            </div>
          </div>

          {/* Right animated stack of sample essays */}
          <div ref={stackRef} className="lg:col-span-7 space-y-5">
            <div className="flex items-center justify-between border-b border-[#141414]/12 pb-3 text-xs text-[#6A6357]">
              <span className="tracking-[0.12em] uppercase">Recent sample editions</span>
              <span>Select any issue to read an excerpt</span>
            </div>

            {SAMPLE_ESSAYS.map((essay, idx) => (
              <article
                key={essay.id}
                onClick={() => onSelectEssay(essay)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectEssay(essay);
                  }
                }}
                tabIndex={0}
                role="button"
                data-cursor="Read"
                aria-label={`Read excerpt of ${essay.title}`}
                className="essay-fan-card group relative rounded-2xl border border-[#141414]/10 bg-[#EFE4D2]/75 p-6 sm:p-8 transition-[background-color,border-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#FFFDF9] hover:border-[#B08D4A]/60 hover:shadow-[0_18px_42px_rgba(20,20,20,0.06)] will-change-transform focus-visible:outline-2 focus-visible:outline-[#B08D4A]"
              >
                <div className="flex items-center justify-between gap-4">
                  {/* Unboxed clean metadata (zero pills) */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#6A6357]">
                    <span className="font-medium text-[#85652A] tabular-nums">{essay.issue}</span>
                    <span aria-hidden="true">·</span>
                    <span>{essay.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{essay.readTime}</span>
                  </div>

                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#141414]/12 text-[#141414] transition-colors duration-300 group-hover:border-[#B08D4A] group-hover:bg-[#2F3E2C] group-hover:text-[#FAF3E8]">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl sm:text-[1.75rem] font-normal leading-[1.18] tracking-[-0.02em] text-[#141414] transition-colors group-hover:text-[#2F3E2C]">
                  {essay.title}
                </h3>

                <p className="mt-3 max-w-2xl text-sm sm:text-[0.95rem] leading-[1.6] text-[#4A453C]">
                  {essay.summary}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-[#141414]/8 pt-4 text-xs text-[#6A6357]">
                  <span>{essay.date}</span>
                  <span className="font-medium text-[#141414] group-hover:text-[#85652A] transition-colors">
                    Read excerpt {idx === 0 ? '→' : ''}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
