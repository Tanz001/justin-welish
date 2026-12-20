import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TIMELINE_ENTRIES, type TimelineEntry } from '../data/content';
import { SectionEyebrow } from './ui/SectionEyebrow';

gsap.registerPlugin(ScrollTrigger);

const EditorialPlate: React.FC<{ entry: TimelineEntry }> = ({ entry }) => {
  return (
    <figure className="timeline-plate w-full">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#141414]/12 bg-[#EFE4D2] slot-hatch">
        <div className="absolute inset-0 bg-gradient-to-br from-[#F6EEE0] via-[#EFE4D2] to-[#E1D2B8]" />

        <svg
          viewBox="0 0 480 360"
          fill="none"
          className="relative z-10 h-full w-full"
          role="img"
          aria-label={entry.plateCaption}
        >
          {entry.motif === 'compass' ? (
            <>
              <circle cx="240" cy="180" r="108" stroke="#2F3E2C" strokeOpacity="0.28" strokeWidth="1.2" />
              <circle cx="240" cy="180" r="76" stroke="#B08D4A" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="4 6" />
              <line x1="240" y1="54" x2="240" y2="306" stroke="#141414" strokeOpacity="0.14" />
              <line x1="114" y1="180" x2="366" y2="180" stroke="#141414" strokeOpacity="0.14" />
              <polygon points="240,104 256,180 240,256 224,180" fill="#2F3E2C" fillOpacity="0.14" stroke="#2F3E2C" strokeOpacity="0.55" strokeWidth="1.2" />
              <circle cx="240" cy="180" r="5" fill="#B08D4A" />
            </>
          ) : null}

          {entry.motif === 'grid' ? (
            <>
              {[0, 1, 2, 3, 4].map((i) => (
                <rect
                  key={i}
                  x={88 + i * 64}
                  y={252 - i * 32}
                  width="46"
                  height={48 + i * 32}
                  fill="#2F3E2C"
                  fillOpacity={0.08 + i * 0.03}
                  stroke="#2F3E2C"
                  strokeOpacity="0.35"
                  strokeWidth="1.1"
                />
              ))}
              <path d="M88 268 L396 92" stroke="#B08D4A" strokeWidth="1.5" strokeDasharray="5 5" />
            </>
          ) : null}

          {entry.motif === 'door' ? (
            <>
              <rect x="164" y="64" width="152" height="232" rx="76" fill="#2F3E2C" fillOpacity="0.1" stroke="#2F3E2C" strokeOpacity="0.4" strokeWidth="1.3" />
              <rect x="184" y="84" width="112" height="196" rx="56" stroke="#B08D4A" strokeOpacity="0.6" strokeWidth="1" />
              <line x1="88" y1="296" x2="392" y2="296" stroke="#141414" strokeOpacity="0.22" strokeWidth="1.2" />
              <circle cx="272" cy="196" r="4.5" fill="#B08D4A" />
            </>
          ) : null}

          {entry.motif === 'desk' ? (
            <>
              <rect x="92" y="218" width="296" height="10" rx="2" fill="#2F3E2C" fillOpacity="0.22" stroke="#2F3E2C" strokeOpacity="0.45" strokeWidth="1" />
              <rect x="168" y="132" width="144" height="86" rx="3" fill="#FAF3E8" stroke="#2F3E2C" strokeOpacity="0.4" strokeWidth="1.2" />
              <line x1="190" y1="154" x2="290" y2="154" stroke="#B08D4A" strokeWidth="1.3" />
              <line x1="190" y1="170" x2="278" y2="170" stroke="#141414" strokeOpacity="0.25" strokeWidth="1" />
              <line x1="190" y1="184" x2="262" y2="184" stroke="#141414" strokeOpacity="0.25" strokeWidth="1" />
              <circle cx="352" cy="194" r="18" stroke="#B08D4A" strokeOpacity="0.65" strokeWidth="1.2" />
              <path d="M126 218 L126 286 M354 218 L354 286" stroke="#2F3E2C" strokeOpacity="0.35" strokeWidth="1.4" />
            </>
          ) : null}
        </svg>

        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-[#FAF3E8]/80 backdrop-blur-sm border-t border-[#141414]/10 px-4 py-2.5 text-[11px] tracking-[0.06em] uppercase text-[#4A453C]">
          <span>{entry.plateLabel}</span>
        </div>
      </div>

      <figcaption className="mt-3 font-display italic text-xs text-[#6A6357]">
        {entry.plateCaption}
      </figcaption>
    </figure>
  );
};

export const StoryTimelineSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const mm = gsap.matchMedia();

    // Pinned horizontal scroll timeline on desktop viewports
    mm.add('(min-width: 1024px)', () => {
      const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth + 96);

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getScrollAmount() + 360}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      // Clip-path plate reveals synced to horizontal progression
      const plates = track.querySelectorAll<HTMLElement>('.timeline-plate');
      plates.forEach((plate, i) => {
        if (i === 0) return;
        gsap.fromTo(
          plate,
          { clipPath: 'inset(0% 18% 0% 0%)', opacity: 0.6 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: plate,
              containerAnimation: tween,
              start: 'left 92%',
              end: 'left 55%',
              scrub: 0.6,
            },
          }
        );
      });
    });

    // Mobile & tablet vertical reveal
    mm.add('(max-width: 1023px)', () => {
      const plates = track.querySelectorAll<HTMLElement>('.timeline-panel');
      plates.forEach((panel) => {
        gsap.fromTo(
          panel,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: panel,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-label="The story timeline"
      className="relative overflow-hidden bg-[#FAF3E8] border-t border-[#141414]/10 py-24 lg:py-0 lg:min-h-screen lg:flex lg:flex-col lg:justify-center"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12 lg:pt-16 lg:pb-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-3">
            <SectionEyebrow index="05" label="The story" />
            <h2 className="font-display text-[clamp(2.1rem,3.8vw,3.3rem)] font-normal leading-[1.08] tracking-[-0.03em] text-[#141414]">
              A quiet detour off the{' '}
              <span className="italic font-light text-[#85652A]">expected</span> path.
            </h2>
          </div>
          <p className="hidden lg:block text-xs tracking-[0.12em] uppercase text-[#6A6357]">
            Keep scrolling to move through the years &rarr;
          </p>
        </div>
      </div>

      {/* Horizontal scrolling track on desktop; vertical editorial stack on smaller screens */}
      <div
        ref={trackRef}
        data-cursor="Drag"
        className="mt-12 lg:mt-6 flex flex-col gap-16 px-5 sm:px-8 lg:flex-row lg:items-stretch lg:gap-14 lg:px-12 lg:pb-12 will-change-transform"
      >
        {TIMELINE_ENTRIES.map((entry, idx) => (
          <article
            key={entry.id}
            className="timeline-panel flex w-full shrink-0 flex-col justify-between rounded-2xl border border-[#141414]/12 bg-[#FAF3E8] p-6 sm:p-9 lg:w-[74vw] xl:w-[62vw] lg:max-w-[840px]"
          >
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
              <div className="md:col-span-6 space-y-4">
                <div className="flex items-center gap-3 text-xs text-[#6A6357]">
                  <span className="tabular-nums text-[#85652A] font-medium">0{idx + 1}</span>
                  <span aria-hidden="true">/</span>
                  <span className="tabular-nums">04</span>
                </div>

                <p className="font-display text-[clamp(2.35rem,4vw,3.75rem)] font-light leading-none tracking-[-0.035em] text-[#2F3E2C] tabular-nums">
                  {entry.period}
                </p>

                <h3 className="font-display text-2xl sm:text-3xl font-normal leading-[1.15] tracking-[-0.02em] text-[#141414]">
                  {entry.headline}
                </h3>

                <p className="text-sm sm:text-[0.98rem] leading-[1.68] text-[#4A453C]">
                  {entry.body}
                </p>
              </div>

              <div className="md:col-span-6">
                <EditorialPlate entry={entry} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
