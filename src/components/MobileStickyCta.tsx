import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface MobileStickyCtaProps {
  onSubscribeClick: () => void;
}

export const MobileStickyCta: React.FC<MobileStickyCtaProps> = ({ onSubscribeClick }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      // Never sit on top of a real signup form
      const formInView = [...document.querySelectorAll('main form')].some((f) => {
        const r = f.getBoundingClientRect();
        return r.top < window.innerHeight && r.bottom > 0;
      });
      setVisible(y > 540 && !formInView);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={{ y: 64, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 64, opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-4 inset-x-0 z-30 flex justify-center px-4 md:hidden pointer-events-none"
        >
          <button
            type="button"
            onClick={onSubscribeClick}
            className="pointer-events-auto inline-flex items-center gap-2 rounded-full  bg-[#14284B] px-5 py-3.5 text-sm font-semibold text-[#FFFFFF] shadow-[0_12px_30px_rgba(20,20,20,0.22)] active:scale-[0.98]"
          >
            <span>Subscribe to The Saturday Essay</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#9CC4EC]" />
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
