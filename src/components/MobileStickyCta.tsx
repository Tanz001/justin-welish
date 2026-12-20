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
      const finalCta = document.getElementById('final-cta');
      let nearEnd = false;
      if (finalCta) {
        const rect = finalCta.getBoundingClientRect();
        nearEnd = rect.top < window.innerHeight * 0.92;
      }
      setVisible(y > 540 && !nearEnd);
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
            className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-[#B08D4A]/50 bg-[#141414]/92 px-5 py-2.5 text-xs font-medium text-[#FAF3E8] backdrop-blur-md shadow-[0_12px_30px_rgba(20,20,20,0.22)] active:scale-[0.98]"
          >
            <span>Subscribe to The Saturday Essay</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#D5B878]" />
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
