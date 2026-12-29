import React, { useRef } from 'react';
import { gsap, MOTION_OK, useMotion } from '../lib';
import { EmailCaptureForm } from './ui/EmailCaptureForm';

export const BookSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const book = useRef<HTMLDivElement>(null);

  useMotion(ref, (mm) => {
    mm.add(MOTION_OK, () => {
      gsap.from('.stage', { rotationY: 70, xPercent: -25, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'top 15%', scrub: 0.6 } });
    });
  });

  const tilt = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !window.matchMedia(MOTION_OK).matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    book.current?.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 50 - 18}deg`);
    book.current?.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 18}deg`);
  };
  const rest = () => {
    book.current?.style.removeProperty('--ry');
    book.current?.style.removeProperty('--rx');
  };

  return (
    <section id="book" ref={ref} className="book-band band">
      <div className="wrap cols">
        <div className="stage" onPointerMove={tilt} onPointerLeave={rest}>
          <div className="book" ref={book} aria-hidden="true">
            <div className="floor" />
            <div className="back" />
            <div className="edge" />
            <div className="cover">
              <strong>More Satur&shy;days</strong>
              <div className="grid7">{Array.from({ length: 28 }, (_, i) => <i key={i} />)}</div>
              <span>Justin Welsh</span>
            </div>
          </div>
        </div>
        <div>
          <h2 className="h2">The book: More Saturdays</h2>
          <p className="lede mb-8 mt-6">
            A collection of mostly sensible lessons about making money, doing good work, and enjoying your life.
            Out in 2027.
          </p>
          <div className="max-w-lg">
            <EmailCaptureForm
              source="book"
              buttonLabel="Notify me"
              placeholder="Your email address"
              successTitle="You’re on the list."
              successBody="You’ll get a note when More Saturdays is ready."
              helperText="Launch news only."
            />
          </div>
        </div>
      </div>
    </section>
  );
};
