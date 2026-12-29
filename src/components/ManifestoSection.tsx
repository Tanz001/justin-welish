import React, { useRef } from 'react';
import { gsap, MOTION_OK, useMotion } from '../lib';

const OLD_SCRIPT = [
  'Take the bigger title.',
  'Carry the heavier calendar.',
  'Trade your best mornings for meetings that could have been a paragraph.',
  'Call the quiet exhaustion ambition.',
];

export const ManifestoSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);

  useMotion(ref, (mm) => {
    mm.add(MOTION_OK, () => {
      gsap.utils.toArray<HTMLElement>('.strike', ref.current).forEach((el) => {
        gsap.fromTo(
          el,
          { backgroundSize: '0% 0.09em', color: '#101b30' },
          { backgroundSize: '100% 0.09em', color: '#7a879b', ease: 'none', scrollTrigger: { trigger: el, start: 'top 62%', end: 'bottom 40%', scrub: 0.4 } }
        );
      });
      gsap.from('.turn', { fontStretch: '62%', ease: 'none', scrollTrigger: { trigger: '.turn', start: 'top 95%', end: 'top 45%', scrub: 0.5 } });
    });
  });

  return (
    <section ref={ref} className="script band" aria-label="The old script">
      <div className="wrap">
        <p className="!text-[1.15rem] !font-normal !leading-normal !tracking-normal">Most of us were handed the same script.</p>
        {OLD_SCRIPT.map((line) => (
          <p key={line}><span className="strike">{line}</span></p>
        ))}
        <p className="turn">You need clear writing, a simple business, and better Tuesdays.</p>
      </div>
    </section>
  );
};
