import React, { useRef, useState } from 'react';
import { HOW_IT_WORKS_STEPS } from '../data/content';
import { MOTION_OK, ScrollTrigger, useMotion } from '../lib';

export const HowItWorksSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const [count, setCount] = useState(52);

  useMotion(ref, (mm) => {
    mm.add(MOTION_OK, () => {
      setCount(1);
      ScrollTrigger.create({
        trigger: '.steps',
        start: 'top 60%',
        end: 'bottom 75%',
        // Slow start, fast finish: it compounds
        onUpdate: (s) => setCount(Math.max(1, Math.round(52 * s.progress ** 1.8))),
      });
    });
  });

  return (
    <section ref={ref} className="year band on-dark" aria-label="How it works">
      <div className="wrap cols">
        <div className="steps">
          {HOW_IT_WORKS_STEPS.map((s) => (
            <div className="step" key={s.title}>
              <h3>{s.title}</h3>
              <p className="when">{s.when}</p>
              <p>{s.description}</p>
            </div>
          ))}
        </div>
        <div className="plot">
          <div className="sats" aria-hidden="true">
            {Array.from({ length: 52 }, (_, i) => <i key={i} className={i < count ? 'on' : ''} />)}
          </div>
          <p><b className="tabular-nums">{count} of 52</b> Saturdays in a year, one idea each.</p>
        </div>
      </div>
    </section>
  );
};
