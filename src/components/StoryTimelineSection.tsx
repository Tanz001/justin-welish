import React, { useRef } from 'react';
import { gsap, MOTION_OK, useMotion } from '../lib';
import { TIMELINE_ENTRIES } from '../data/content';

const INITIALS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export const StoryTimelineSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);

  useMotion(ref, (mm) => {
    mm.add(`(min-width: 1024px) and ${MOTION_OK}`, () => {
      const track = ref.current!.querySelector<HTMLElement>('.track')!;
      const distance = () => track.scrollWidth - window.innerWidth;
      const slide = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true },
      });
      gsap.utils.toArray<HTMLElement>('.era', ref.current).forEach((era, i) => {
        const blocks = era.querySelectorAll('.slot i');
        if (i && blocks.length) {
          gsap.from(blocks, {
            scaleY: 0, transformOrigin: 'top', duration: 0.5, stagger: 0.03, ease: 'expo.out',
            scrollTrigger: { trigger: era, containerAnimation: slide, start: 'left 65%', toggleActions: 'play none none reverse' },
          });
        }
      });
    });
    mm.add(`(max-width: 1023px) and ${MOTION_OK}`, () => {
      gsap.utils.toArray<HTMLElement>('.wk', ref.current).forEach((wk) => {
        const blocks = wk.querySelectorAll('.slot i');
        if (blocks.length) gsap.from(blocks, { scaleY: 0, transformOrigin: 'top', duration: 0.5, stagger: 0.03, ease: 'expo.out', scrollTrigger: { trigger: wk, start: 'top 75%', once: true } });
      });
    });
  });

  return (
    <section id="about" ref={ref} className="story band lg:!py-0" aria-label="The story">
      <div className="flex flex-col justify-center lg:h-screen lg:pt-[72px]">
        <h2 className="h2 mb-10 px-[var(--gutter)] lg:mb-[5vh]">Twenty years, four kinds of week</h2>
        <div className="track">
          {TIMELINE_ENTRIES.map((t) => (
            <article className="era" key={t.period}>
              <div>
                <p className="when !text-[var(--red)]">{t.period}</p>
                <h3>{t.headline}</h3>
                <p>{t.body}</p>
              </div>
              <figure>
                <div className="wk" aria-hidden="true">
                  {t.week.map((day, d) => (
                    <div key={d}>
                      <span>{INITIALS[d]}</span>
                      <div className="slot">
                        {day.map(([top, h]) => <i key={top} style={{ top: `${top}%`, height: `${h}%` }} />)}
                      </div>
                    </div>
                  ))}
                </div>
                <figcaption>{t.caption}</figcaption>
              </figure>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
