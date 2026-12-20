import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { FAQ_ITEMS } from '../data/content';
import { SectionEyebrow } from './ui/SectionEyebrow';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      aria-label="Frequently asked questions"
      className="bg-[#EFE4D2]/50 border-t border-[#141414]/10 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <SectionEyebrow index="09" label="FAQ" />
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.08] tracking-[-0.03em] text-[#141414]">
              Plain answers to common <span className="italic font-light text-[#85652A]">questions.</span>
            </h2>
            <p className="text-sm leading-[1.65] text-[#4A453C]">
              Nothing buried in fine print. Policy lines marked below can be updated before launch.
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-[#141414]/15">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="border-b border-[#141414]/15"
                >
                  <button
                    type="button"
                    onClick={() => toggle(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`panel-${item.id}`}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-[#2F3E2C]"
                  >
                    <span className="font-display text-xl sm:text-2xl font-normal tracking-[-0.015em] text-[#141414]">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#141414]/18 text-[#141414] transition-colors"
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={`panel-${item.id}`}
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pr-8 space-y-2.5">
                          <p className="text-sm sm:text-base leading-[1.7] text-[#4A453C]">
                            {item.answer}
                          </p>
                          {item.policyNote ? (
                            <p className="text-xs italic font-display text-[#85652A]">
                              Note: {item.policyNote}
                            </p>
                          ) : null}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
