import React, { useRef } from 'react';
import { gsap, MOTION_OK, useMotion } from '../lib';
import { EmailCaptureForm } from './ui/EmailCaptureForm';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const FinalCtaSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);

  useMotion(ref, (mm) => {
    mm.add(MOTION_OK, () => {
      // Each day rolls over to Saturday
      gsap.fromTo('.reel', { yPercent: 0, y: 0 }, {
        yPercent: -50, duration: 0.9, stagger: 0.11, ease: 'expo.inOut',
        scrollTrigger: { trigger: '.flip', start: 'top 62%', toggleActions: 'play none none reverse' },
      });
    });
  });

  return (
    <section id="final-cta" ref={ref} className="finale on-dark">
      <div className="flip" aria-hidden="true">
        {DAYS.map((d) => (
          <div key={d}>
            <div className="reel"><span>{d}</span><span>Sat</span></div>
          </div>
        ))}
      </div>
      <div className="wrap band">
        <h2>More Saturdays. Starting this one.</h2>
        <div className="cols">
          <p className="max-w-[32em] text-[1.2rem] leading-normal">
            Join 200,000+ readers getting one calm, practical essay every Saturday morning, plus three free guides
            when you subscribe.
          </p>
          <EmailCaptureForm
            source="final-cta"
            theme="dark"
            size="lg"
            buttonLabel="Join free"
            placeholder="Your email address"
            helperText="Free. Unsubscribe in one click."
          />
        </div>
      </div>
    </section>
  );
};
