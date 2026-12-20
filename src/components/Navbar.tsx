import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_LINKS } from '../data/content';

interface NavbarProps {
  activeSection: string;
  onNavigate: (href: string) => void;
  scrollProgress: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  scrollProgress,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
          scrolled
            ? 'bg-[#FAF3E8]/85 backdrop-blur-md border-b border-[#141414]/10'
            : 'bg-[#FAF3E8]/60 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        {/* Top gold scroll progress hairline */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full origin-left bg-[#B08D4A]"
          style={{ transform: `scaleX(${Math.min(Math.max(scrollProgress, 0), 1)})` }}
        />

        <div className="mx-auto flex h-16 md:h-[72px] max-w-[1380px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
          {/* Zone 1: Brand mark (single-line) */}
          <a
            href="#top"
            onClick={(e) => handleLinkClick(e, '#top')}
            className="flex items-baseline gap-2.5 whitespace-nowrap shrink-0 text-[#141414] focus-visible:rounded-sm"
            aria-label="Justin Welsh — The Saturday Essay home"
          >
            <span className="font-display text-2xl font-medium tracking-[-0.04em] leading-none">
              tse<span className="text-[#B08D4A]">.</span>
            </span>
            <span className="text-sm font-medium tracking-[-0.01em] text-[#4A453C]">
              Justin Welsh
            </span>
          </a>

          {/* Zone 2: Concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`nav-link-underline text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive ? 'is-active text-[#141414]' : 'text-[#4A453C] hover:text-[#141414]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action / Mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#final-cta"
              onClick={(e) => handleLinkClick(e, '#final-cta')}
              data-cursor="Subscribe"
              className="hidden md:inline-flex items-center justify-center rounded-full bg-[#141414] px-5 py-2.5 text-xs font-medium tracking-[0.01em] text-[#FAF3E8] whitespace-nowrap shrink-0 transition-colors duration-300 hover:bg-[#2F3E2C]"
            >
              Get the Saturday Essay
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-full border border-[#141414]/15 text-[#141414] transition-colors hover:bg-[#EFE4D2]"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile navigation overlay */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#2F3E2C] px-6 pt-28 pb-10 text-[#FAF3E8] md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-5">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + idx * 0.05, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-baseline justify-between border-b border-[#F6EFE2]/15 pb-4 font-display text-3xl font-normal tracking-[-0.02em] text-[#FAF3E8]"
                >
                  <span>{link.label}</span>
                  <span className="font-sans-body text-xs tracking-[0.14em] text-[#D5B878] tabular-nums">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.35 }}
              className="space-y-4"
            >
              <p className="text-sm leading-relaxed text-[#D5CBB8]">
                One essay, every Saturday at 8:15 a.m. ET. Five minutes, no noise.
              </p>
              <a
                href="#final-cta"
                onClick={(e) => handleLinkClick(e, '#final-cta')}
                className="flex w-full items-center justify-center rounded-full bg-[#D5B878] px-6 py-4 text-sm font-medium text-[#141414]"
              >
                Get the Saturday Essay
              </a>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
};
