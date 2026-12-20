import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionEyebrow } from './ui/SectionEyebrow';

gsap.registerPlugin(ScrollTrigger);

const MANIFESTO_SEGMENTS = [
  'Most of us were handed the same script.',
  'Take the bigger title.',
  'Carry the heavier calendar.',
  'Trade your best mornings for meetings that could have been a paragraph.',
  'And call the quiet exhaustion ambition.',
  'I ran that playbook for a decade until burnout made the decision for me.',
  'You don’t need a massive team, venture money, or a sixty-hour week to do meaningful work.',
  'You need clear writing, a simple business, and the nerve to measure success by how your Tuesdays actually feel.',
];

export const ManifestoSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const textEl = textRef.current;
    if (!section || !textEl) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const words = textEl.querySelectorAll('.scrub-word');

    if (reduced) {
      gsap.set(words, { opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      // Word-by-word scroll scrub reveal from muted stone to rich ink
      gsap.fromTo(
        words,
        { opacity: 0.2 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: textEl,
            start: 'top 78%',
            end: 'bottom 42%',
            scrub: 0.65,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const allWords = MANIFESTO_SEGMENTS.join(' ').split(' ');

  return (
    <section
      ref={sectionRef}
      aria-label="Manifesto"
      className="bg-[#FAF3E8] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 sm:mb-14">
          <SectionEyebrow index="01" label="The problem" />
        </div>

        <p
          ref={textRef}
          className="font-display text-[clamp(1.75rem,3.6vw,3.35rem)] font-normal leading-[1.22] tracking-[-0.025em] text-[#141414]"
        >
          {allWords.map((word, idx) => {
            const emphasize =
              word === 'burnout' || word === 'Tuesdays' || word === 'meaningful';
            return (
              <span
                key={`${word}-${idx}`}
                className={`scrub-word inline-block mr-[0.26em] transition-opacity duration-150 ${
                  emphasize ? 'italic text-[#85652A]' : ''
                }`}
              >
                {word}
              </span>
            );
          })}
        </p>

        <div className="mt-14 sm:mt-16 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-[#141414]/12 pt-6">
          <p className="text-sm text-[#4A453C]">
            Short sentences. Honest trade-offs. Zero guru-speak.
          </p>
          <p className="font-display italic text-base text-[#85652A]">
            — Justin Welsh
          </p>
        </div>
      </div>
    </section>
  );
};
