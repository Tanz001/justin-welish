import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };

/** Runs a scoped GSAP setup once, and skips it for people who prefer reduced motion. */
export function useMotion(ref: RefObject<HTMLElement | null>, setup: (mm: gsap.MatchMedia) => void) {
  useEffect(() => {
    if (!ref.current) return;
    const mm = gsap.matchMedia(ref.current);
    setup(mm);
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

export const MOTION_OK = '(prefers-reduced-motion: no-preference)';
