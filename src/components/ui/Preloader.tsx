import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<SVGSVGElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setHidden(true);
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const paths = wordRef.current?.querySelectorAll<SVGPathElement>('path, circle');
      if (paths) {
        paths.forEach((p) => {
          const len = p.getTotalLength ? p.getTotalLength() : 120;
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len, fillOpacity: 0 });
        });
      }

      const tl = gsap.timeline({
        onComplete: () => {
          setHidden(true);
          onComplete();
        },
      });

      if (paths) {
        tl.to(paths, {
          strokeDashoffset: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power2.inOut',
        }).to(
          paths,
          {
            fillOpacity: 1,
            duration: 0.35,
            ease: 'power2.out',
          },
          '-=0.22'
        );
      }

      tl.fromTo(
        ruleRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.55, ease: 'power3.inOut' },
        '-=0.45'
      )
        .to(
          [wordRef.current, ruleRef.current],
          {
            y: -18,
            opacity: 0,
            duration: 0.35,
            ease: 'power2.in',
          },
          '+=0.18'
        )
        .to(
          overlayRef.current,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.7,
            ease: 'expo.inOut',
          },
          '-=0.15'
        );
    }, overlayRef);

    return () => ctx.revert();
  }, [onComplete]);

  if (hidden) return null;

  return (
    <div
      ref={overlayRef}
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      aria-hidden="true"
      className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#2F3E2C] text-[#FAF3E8]"
    >
      {/* Editorial monogram stroke draw ("tse.") */}
      <svg
        ref={wordRef}
        viewBox="0 0 220 84"
        className="w-40 sm:w-48 h-auto overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Letter t */}
        <path
          d="M28 16V60C28 66 32 69 39 69C43 69 47 67.5 49 66M18 31H44"
          stroke="#D5B878"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="transparent"
        />
        {/* Letter s */}
        <path
          d="M101 35C97 30 90 29 83 31C75 33 73 40 79 44C86 48 97 48 102 54C106 59 102 68 91 69C82 70 74 66 71 61"
          stroke="#D5B878"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="transparent"
        />
        {/* Letter e */}
        <path
          d="M126 50H164C164 36 156 29 145 29C133 29 125 38 125 50C125 62 133 69 147 69C154 69 160 66 164 61"
          stroke="#D5B878"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="transparent"
        />
        {/* Editorial period */}
        <circle cx="183" cy="64" r="4.2" stroke="#D5B878" strokeWidth="2" fill="#D5B878" />
      </svg>

      <div
        ref={ruleRef}
        className="mt-5 h-[1px] w-28 origin-center bg-[#D5B878]/65"
      />
      <p className="mt-4 text-xs tracking-[0.22em] text-[#D5CBB8]">
        The Saturday Essay
      </p>
    </div>
  );
};
