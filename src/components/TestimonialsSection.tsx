import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TESTIMONIALS } from '../data/content';
import { SectionEyebrow } from './ui/SectionEyebrow';

gsap.registerPlugin(ScrollTrigger);

export const TestimonialsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelectorAll('.quote-card'),
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const featured = TESTIMONIALS.find((t) => t.featured)!;
  const others = TESTIMONIALS.filter((t) => !t.featured);

  return (
    <section
      ref={sectionRef}
      aria-label="Reader and sponsor testimonials"
      className="bg-[#FAF3E8] border-t border-[#141414]/10 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-4">
            <SectionEyebrow index="06" label="Wall of love" />
            <h2 className="font-display text-[clamp(2.1rem,4vw,3.45rem)] font-normal leading-[1.06] tracking-[-0.03em] text-[#141414]">
              Words from readers &amp; <span className="italic font-light text-[#85652A]">partners.</span>
            </h2>
          </div>
          <p className="max-w-sm text-xs italic font-display text-[#6A6357]">
            Placeholder slots below — replace with real reader, customer, and sponsor testimonials
            before publishing.
          </p>
        </div>

        {/* Featured sponsor testimonial */}
        <article className="quote-card mt-12 rounded-2xl border border-[#B08D4A]/45 bg-[#EFE4D2]/70 p-8 sm:p-12">
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#85652A]">
            {featured.tag}
          </p>
          <blockquote className="mt-5 font-display text-[clamp(1.35rem,2.4vw,2rem)] italic font-normal leading-[1.38] tracking-[-0.015em] text-[#141414]">
            {featured.quote}
          </blockquote>
          <footer className="mt-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-t border-[#141414]/10 pt-5">
            <span className="text-sm font-medium text-[#141414]">{featured.name}</span>
            <span className="text-xs text-[#4A453C]">{featured.role}</span>
          </footer>
        </article>

        {/* Asymmetric masonry grid of reader & customer quotes */}
        <div className="mt-6 columns-1 gap-6 md:columns-2 lg:columns-3 space-y-6">
          {others.map((item) => (
            <article
              key={item.id}
              className="quote-card break-inside-avoid rounded-2xl border border-[#141414]/10 bg-[#FFFDF9] p-6 sm:p-7 transition-colors duration-300 hover:border-[#B08D4A]/55"
            >
              <p className="text-[11px] font-medium tracking-[0.06em] text-[#85652A]">
                {item.tag}
              </p>
              <blockquote className="mt-3.5 text-[0.95rem] leading-[1.68] text-[#141414]">
                {item.quote}
              </blockquote>
              <footer className="mt-5 border-t border-[#141414]/8 pt-4">
                <p className="text-sm font-medium text-[#141414]">{item.name}</p>
                <p className="mt-0.5 text-xs text-[#6A6357]">{item.role}</p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
