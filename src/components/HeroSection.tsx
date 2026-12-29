import React, { useRef } from 'react';
import { gsap, MOTION_OK, ScrollTrigger, useMotion } from '../lib';
import { EmailCaptureForm } from './ui/EmailCaptureForm';

type Block = { t: string; top: number; h: number; stays?: boolean };

// The meetings fall out of the week on load; only the writing stays.
const DAYS: { name: string; blocks: Block[] }[] = [
  { name: 'Mon', blocks: [{ t: 'Standup', top: 10, h: 9 }, { t: 'Write', top: 21, h: 20, stays: true }, { t: 'Sync', top: 44, h: 14 }, { t: 'Review', top: 61, h: 26 }] },
  { name: 'Tue', blocks: [{ t: '1:1', top: 10, h: 14 }, { t: 'Write', top: 26, h: 26, stays: true }, { t: 'Budget', top: 55, h: 12 }, { t: 'Call', top: 70, h: 22 }] },
  { name: 'Wed', blocks: [{ t: 'Write', top: 12, h: 20, stays: true }, { t: 'All hands', top: 35, h: 24 }, { t: 'Status', top: 62, h: 10 }, { t: 'Sync', top: 75, h: 17 }] },
  { name: 'Thu', blocks: [{ t: 'Call', top: 10, h: 10 }, { t: 'Write', top: 22, h: 26, stays: true }, { t: 'Pipeline', top: 51, h: 18 }, { t: '1:1', top: 72, h: 14 }] },
  { name: 'Fri', blocks: [{ t: 'Standup', top: 10, h: 12 }, { t: 'Report', top: 25, h: 30 }, { t: 'Sync', top: 58, h: 12 }, { t: 'Call', top: 73, h: 19 }] },
];

export const HeroSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);

  useMotion(ref, (mm) => {
    mm.add({ wide: `(min-width: 821px) and ${MOTION_OK}`, small: `(max-width: 820px) and ${MOTION_OK}` }, (ctx) => {
      const { wide } = ctx.conditions as { wide: boolean };
      const tl = gsap.timeline({ defaults: { ease: 'expo.inOut' }, onComplete: () => ScrollTrigger.refresh() });

      if (wide) {
        // Seven equal days, packed with meetings
        tl.set('.day .gone', { opacity: 1 })
          .from('.day i', { scaleY: 0, transformOrigin: 'top', duration: 0.4, stagger: 0.018, ease: 'power3.out' })
          // The meetings drop out
          .to('.day .gone', { y: '110vh', rotation: () => gsap.utils.random(-50, 50), duration: 0.9, stagger: { each: 0.025, from: 'random' }, ease: 'power3.in' }, '+=0.15')
          // Saturday takes the space
          .from('.day', { width: () => window.innerWidth / 7, duration: 1.15 }, '-=0.45')
          .from('.sat', { backgroundColor: '#b4d1ec', duration: 0.7, ease: 'power2.inOut' }, '<0.1');
      } else {
        tl.from('.weekdays', { height: '46vh', duration: 1 }).from('.sat', { backgroundColor: '#b4d1ec', duration: 0.7 }, '<');
      }

      tl.from('.ghost', { yPercent: -60, duration: 1.1, ease: 'expo.out' }, '-=0.45')
        .from('.face img', { yPercent: 100, duration: 1.1, ease: 'expo.out' }, '<')
        .from('.line > span', { yPercent: 110, duration: 0.95, stagger: 0.09, ease: 'expo.out' }, '<0.1')
        .from('.join', { y: 26, opacity: 0, duration: 0.7, ease: 'power3.out' }, '<0.35');

      if (wide) {
        const st = { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true };
        gsap.to('.face', { yPercent: 9, ease: 'none', scrollTrigger: st });
        gsap.to('.copy h1', { yPercent: 16, ease: 'none', scrollTrigger: st });
      }
    });
  });

  return (
    <section id="top" ref={ref} className="hero">
      <div className="weekdays" aria-hidden="true">
        {DAYS.map((d) => (
          <div className="day" key={d.name}>
            <b>{d.name}</b>
            {d.blocks.map((b) => (
              <i key={b.top} className={b.stays ? '' : 'gone'} style={{ top: `${b.top}%`, height: `${b.h}%` }}>
                {b.t}
              </i>
            ))}
          </div>
        ))}
      </div>

      <div className="sat on-dark">
        <span className="ghost" aria-hidden="true">Sat</span>
        <div className="copy">
          <h1>
            <span className="line"><span>Build a</span></span>
            <span className="line"><span>business</span></span>
            <span className="line"><span>that fits</span></span>
            <span className="line"><span>your life.</span></span>
          </h1>
          <div className="join">
            <p>
              I write The Saturday Essay for 200,000+ ambitious people living and working on their own terms.
            </p>
            <EmailCaptureForm
              source="hero"
              theme="dark"
              buttonLabel="Join free"
              placeholder="Your email address"
              helperText="One essay every Saturday, 8:15 a.m. ET. Unsubscribe anytime."
            />
          </div>
        </div>
        <div className="face">
          <img src="/justin-cutout.png" alt="Justin Welsh, in tortoiseshell glasses and a navy shirt" width={800} height={800} />
        </div>
      </div>

      <div className="day sun" aria-hidden="true"><b>Sun</b></div>
    </section>
  );
};
