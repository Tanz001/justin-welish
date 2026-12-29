import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { FAQ_ITEMS } from '../data/content';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);
  return (
    <section className="band" aria-label="Questions">
      <div className="wrap faq">
        <h2 className="h2 !text-[clamp(2.2rem,4vw,3.6rem)]">Plain answers</h2>
        <div className="list">
          {FAQ_ITEMS.map((item) => {
            const open = openId === item.id;
            return (
              <div className="item" key={item.id}>
                <button type="button" aria-expanded={open} aria-controls={`panel-${item.id}`} onClick={() => setOpenId(open ? null : item.id)}>
                  {item.question}
                  <Plus aria-hidden="true" />
                </button>
                <AnimatePresence initial={false}>
                  {open ? (
                    <motion.div
                      id={`panel-${item.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="a">{item.answer}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
