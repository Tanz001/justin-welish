import React, { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap, MOTION_OK, useMotion } from '../lib';
import { SAMPLE_ESSAYS, type EssaySample } from '../data/content';

export const EssaysSection: React.FC<{ onSelectEssay: (e: EssaySample) => void }> = ({ onSelectEssay }) => {
  const ref = useRef<HTMLElement>(null);

  useMotion(ref, (mm) => {
    mm.add(MOTION_OK, () => {
      gsap.from('.essay h3', {
        x: 60, duration: 0.9, stagger: 0.07, ease: 'expo.out',
        scrollTrigger: { trigger: '.essay-list', start: 'top 80%', once: true },
      });
    });
  });

  return (
    <section id="essays" ref={ref} className="essays band">
      <div className="wrap">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="h2">The Saturday Essay</h2>
          <p className="lede max-w-[25em]">
            Five minutes, no noise. Clear thinking on making money, doing good work and enjoying your life.
          </p>
        </div>
        <div className="essay-list">
          {SAMPLE_ESSAYS.map((e) => (
            <button type="button" key={e.id} className="essay" onClick={() => onSelectEssay(e)}>
              <b>{e.category}</b>
              <div>
                <h3>{e.title}</h3>
                <p>{e.summary}</p>
              </div>
              <ArrowUpRight aria-hidden="true" />
            </button>
          ))}
        </div>
        <p className="mt-5 text-[15px] text-[#33425c]">Sample essays, written for this concept page.</p>
      </div>
    </section>
  );
};
