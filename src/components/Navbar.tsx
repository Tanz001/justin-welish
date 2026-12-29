import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_LINKS } from '../data/content';

interface NavbarProps {
  activeSection: string;
  onNavigate: (href: string) => void;
  scrollProgress: number;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate, scrollProgress }) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const go = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header className="nav">
        <div className="row">
          <a href="#top" onClick={(e) => go(e, '#top')} className="brand wide">
            Justin Welsh
          </a>
          <nav aria-label="Primary">
            {NAV_LINKS.map((l) => (
              <a key={l.id} href={l.href} onClick={(e) => go(e, l.href)} className={activeSection === l.id ? 'on' : ''}>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href="#final-cta" onClick={(e) => go(e, '#final-cta')} className="btn max-sm:!hidden">
              Join free
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="grid h-11 w-11 place-items-center rounded-full bg-[var(--sky)] min-[1101px]:hidden"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        <div className="week-progress" aria-hidden="true">
          {Array.from({ length: 7 }, (_, i) => (
            <i key={i} style={{ '--p': Math.min(1, Math.max(0, scrollProgress * 7 - i)) } as React.CSSProperties} />
          ))}
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="on-dark fixed inset-0 z-40 flex flex-col justify-end bg-[var(--red)] px-5 pb-8 pt-24 text-white min-[1101px]:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.id}
                  href={l.href}
                  onClick={(e) => go(e, l.href)}
                  className="wide border-t border-white/40 py-3 text-[2.4rem] leading-tight"
                >
                  {l.label}
                </a>
              ))}
            </nav>
            <a href="#final-cta" onClick={(e) => go(e, '#final-cta')} className="btn white mt-6">
              Join free
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
};
