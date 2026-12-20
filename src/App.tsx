import React, { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionConfig } from 'framer-motion';
import type { EssaySample, ProductItem } from './data/content';
import { Preloader } from './components/ui/Preloader';
import { CustomCursor } from './components/ui/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrustBar } from './components/TrustBar';
import { ManifestoSection } from './components/ManifestoSection';
import { SaturdayEssaySection } from './components/SaturdayEssaySection';
import { ProductsSection } from './components/ProductsSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { StoryTimelineSection } from './components/StoryTimelineSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { SponsorSection } from './components/SponsorSection';
import { BookSection } from './components/BookSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { MobileStickyCta } from './components/MobileStickyCta';
import {
  EssayReaderModal,
  ProductDetailModal,
  SponsorInquiryModal,
} from './components/EditorialModals';

gsap.registerPlugin(ScrollTrigger);

const OBSERVED_SECTION_IDS = ['essays', 'products', 'about', 'sponsor', 'book'];

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [heroReady, setHeroReady] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('');
  const [selectedEssay, setSelectedEssay] = useState<EssaySample | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [sponsorModalOpen, setSponsorModalOpen] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setHeroReady(true);
    // Refresh ScrollTrigger measurements once preloader clears
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, []);

  // Initialize Lenis smooth scrolling synced with GSAP ScrollTrigger
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setHeroReady(true);
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Track global scroll progress for top gold bar and footer circular ring
  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress(docHeight > 0 ? scrollTop / docHeight : 0);
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    updateProgress();
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  // Highlight active nav item as sections enter viewport
  useEffect(() => {
    const elements = OBSERVED_SECTION_IDS.map((id) => document.getElementById(id)).filter(
      Boolean
    ) as HTMLElement[];

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -48% 0px',
        threshold: [0.05, 0.2, 0.45],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((href: string) => {
    const targetId = href.replace('#', '');
    if (targetId === 'top') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.0 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const target = document.getElementById(targetId);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  // Pause Lenis while a modal dialog is open
  useEffect(() => {
    const modalOpen = Boolean(selectedEssay || selectedProduct || sponsorModalOpen);
    if (modalOpen) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [selectedEssay, selectedProduct, sponsorModalOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#FAF3E8] text-[#141414]">
        {/* Skip link for keyboard accessibility */}
        <a
          href="#essays"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[130] focus:rounded-full focus:bg-[#141414] focus:px-5 focus:py-2.5 focus:text-sm focus:text-[#FAF3E8]"
        >
          Skip to main content
        </a>

        {/* Archival film-grain texture */}
        <div className="film-grain" aria-hidden="true" />

        {/* Preloader monogram animation */}
        <Preloader onComplete={handlePreloaderComplete} />

        {/* Desktop contextual custom cursor */}
        <CustomCursor />

        {/* 0. Sticky Navigation */}
        <Navbar
          activeSection={activeSection}
          onNavigate={handleNavigate}
          scrollProgress={scrollProgress}
        />

        <main>
          {/* 1. Hero */}
          <HeroSection ready={heroReady} />

          {/* 2. Trust Bar & Theme Ticker */}
          <TrustBar />

          {/* 3. The Problem / Manifesto (scroll-scrubbed words) */}
          <ManifestoSection />

          {/* 4. The Saturday Essay (flagship) */}
          <SaturdayEssaySection onSelectEssay={setSelectedEssay} />

          {/* 5. The Systems (products + interactive selector) */}
          <ProductsSection onSelectProduct={setSelectedProduct} />

          {/* 6. How It Works (drawing SVG path) */}
          <HowItWorksSection />

          {/* 7. The Story (pinned horizontal-scroll timeline) */}
          <StoryTimelineSection />

          {/* 8. Proof / Wall of Love */}
          <TestimonialsSection />

          {/* 9. Sponsor the Essay (dark forest-green inverted band) */}
          <SponsorSection onOpenSponsorModal={() => setSponsorModalOpen(true)} />

          {/* 10. The Book (CSS 3D tilting hardcover) */}
          <BookSection />

          {/* 11. FAQ */}
          <FaqSection />

          {/* 12. Final CTA */}
          <FinalCtaSection />
        </main>

        {/* 13. Footer */}
        <Footer scrollProgress={scrollProgress} onNavigate={handleNavigate} />

        {/* Subtle mobile sticky subscribe pill */}
        <MobileStickyCta onSubscribeClick={() => handleNavigate('#final-cta')} />

        {/* Interactive editorial modals */}
        <EssayReaderModal
          essay={selectedEssay}
          onClose={() => setSelectedEssay(null)}
        />
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
        <SponsorInquiryModal
          open={sponsorModalOpen}
          onClose={() => setSponsorModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
