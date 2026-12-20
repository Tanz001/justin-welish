import React, { useMemo, useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { PRODUCTS, type ProductItem } from '../data/content';
import { SectionEyebrow } from './ui/SectionEyebrow';

interface ProductsSectionProps {
  onSelectProduct: (product: ProductItem) => void;
}

interface SpotlightCardProps {
  product: ProductItem;
  highlighted: boolean;
  onSelect: () => void;
}

const SpotlightCard: React.FC<SpotlightCardProps> = ({ product, highlighted, onSelect }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x: px, y: py, active: true });

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const rx = ((py - 50) / 50) * -2.8;
      const ry = ((px - 50) / 50) * 2.8;
      el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
    }
  };

  const handleLeave = () => {
    setSpot((prev) => ({ ...prev, active: false }));
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)';
    }
  };

  return (
    <motion.div
      layout
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      data-cursor="Explore"
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-7 sm:p-9 transition-[border-color,background-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
        highlighted
          ? 'border-[#B08D4A] bg-[#FFFDF9] shadow-[0_24px_60px_rgba(47,62,44,0.1)]'
          : 'border-[#141414]/12 bg-[#EFE4D2]/70 hover:border-[#B08D4A]/65 hover:bg-[#FAF3E8]'
      }`}
    >
      {/* Mouse-tracking gold radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, rgba(176,141,74,0.14), transparent 62%)`,
        }}
      />

      <div className="relative z-10 flex flex-col">
        <div className="flex items-center justify-between gap-4 border-b border-[#141414]/10 pb-4 text-xs">
          <div className="flex items-center gap-2 text-[#6A6357]">
            <span className="font-medium text-[#85652A] tabular-nums">{product.index}</span>
            <span aria-hidden="true">·</span>
            <span>{product.priceLabel}</span>
          </div>
          {highlighted ? (
            <span className="font-medium text-[#2F3E2C] tracking-[0.02em]">
              Recommended match
            </span>
          ) : null}
        </div>

        <h3 className="mt-6 font-display text-2xl sm:text-[2rem] font-normal leading-[1.12] tracking-[-0.025em] text-[#141414]">
          {product.name}
        </h3>

        <p className="mt-3 text-sm sm:text-base leading-[1.6] text-[#4A453C]">
          {product.tagline}
        </p>

        <p className="mt-5 text-xs font-medium tracking-[0.08em] uppercase text-[#6A6357]">
          Who it’s for
        </p>
        <p className="mt-1.5 text-sm leading-[1.55] text-[#4A453C]">
          {product.audience}
        </p>

        <ul className="mt-6 space-y-2.5 border-t border-[#141414]/8 pt-5">
          {product.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2.5 text-sm leading-[1.55] text-[#141414]">
              <Check
                aria-hidden="true"
                className="mt-1 h-3.5 w-3.5 shrink-0 text-[#85652A]"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <p className="mt-6 font-display italic text-[0.98rem] leading-[1.5] text-[#2F3E2C]">
          “{product.outcome}”
        </p>
      </div>

      <div className="relative z-10 mt-8 pt-4">
        <button
          type="button"
          onClick={onSelect}
          className={`inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors duration-300 ${
            highlighted
              ? 'bg-[#2F3E2C] text-[#FAF3E8] hover:bg-[#141414]'
              : 'bg-[#141414] text-[#FAF3E8] hover:bg-[#2F3E2C]'
          }`}
        >
          <span>{product.ctaLabel}</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </motion.div>
  );
};

export const ProductsSection: React.FC<ProductsSectionProps> = ({ onSelectProduct }) => {
  const [goal, setGoal] = useState<'audience' | 'consistency'>('audience');
  const [budget, setBudget] = useState<'ready' | 'explore'>('ready');

  const recommendedId = useMemo<ProductItem['id']>(() => {
    if (budget === 'explore') return 'free-guides';
    return goal === 'audience' ? 'linkedin-os' : 'content-os';
  }, [goal, budget]);

  const primaryProducts = PRODUCTS.filter((p) => p.featured);
  const freeGuides = PRODUCTS.find((p) => !p.featured)!;

  return (
    <section
      id="products"
      className="bg-[#FAF3E8] border-t border-[#141414]/10 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7 space-y-5">
            <SectionEyebrow index="03" label="The systems" />
            <h2 className="font-display text-[clamp(2.2rem,4.4vw,3.9rem)] font-normal leading-[1.04] tracking-[-0.03em] text-[#141414] [text-wrap:balance]">
              Playbooks built to run by{' '}
              <span className="italic font-light text-[#85652A]">one person.</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base leading-[1.65] text-[#4A453C]">
              Everything I use to grow an audience, write consistently, and run a calm digital
              business—documented without fluff or complex software stacks.
            </p>
          </div>
        </div>

        {/* Interactive "Which one is right for me?" selector */}
        <div className="mt-12 rounded-2xl border border-[#141414]/12 bg-[#EFE4D2]/55 p-5 sm:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="font-display text-lg font-medium text-[#141414]">
                Which one is right for me?
              </p>
              <p className="mt-0.5 text-xs text-[#6A6357]">
                Choose your focus and starting point to highlight the best fit below.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
              {/* Toggle 1: Goal */}
              <div
                role="group"
                aria-label="Primary goal"
                className="inline-flex rounded-xl bg-[#FAF3E8] p-1 border border-[#141414]/10"
              >
                <button
                  type="button"
                  onClick={() => setGoal('audience')}
                  data-cursor="Toggle"
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                    goal === 'audience'
                      ? 'bg-[#2F3E2C] text-[#FAF3E8]'
                      : 'text-[#4A453C] hover:text-[#141414]'
                  }`}
                >
                  Grow on LinkedIn
                </button>
                <button
                  type="button"
                  onClick={() => setGoal('consistency')}
                  data-cursor="Toggle"
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                    goal === 'consistency'
                      ? 'bg-[#2F3E2C] text-[#FAF3E8]'
                      : 'text-[#4A453C] hover:text-[#141414]'
                  }`}
                >
                  Write consistently
                </button>
              </div>

              {/* Toggle 2: Starting point */}
              <div
                role="group"
                aria-label="Starting preference"
                className="inline-flex rounded-xl bg-[#FAF3E8] p-1 border border-[#141414]/10"
              >
                <button
                  type="button"
                  onClick={() => setBudget('ready')}
                  data-cursor="Toggle"
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                    budget === 'ready'
                      ? 'bg-[#141414] text-[#FAF3E8]'
                      : 'text-[#4A453C] hover:text-[#141414]'
                  }`}
                >
                  Ready for a system
                </button>
                <button
                  type="button"
                  onClick={() => setBudget('explore')}
                  data-cursor="Toggle"
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                    budget === 'explore'
                      ? 'bg-[#141414] text-[#FAF3E8]'
                      : 'text-[#4A453C] hover:text-[#141414]'
                  }`}
                >
                  Start free first
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Two flagship product spotlight cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2 items-stretch">
          {primaryProducts.map((product) => (
            <SpotlightCard
              key={product.id}
              product={product}
              highlighted={recommendedId === product.id}
              onSelect={() => onSelectProduct(product)}
            />
          ))}
        </div>

        {/* Smaller third editorial card: Free guides & templates */}
        <motion.div
          layout
          onClick={() => onSelectProduct(freeGuides)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectProduct(freeGuides);
            }
          }}
          data-cursor="Explore"
          className={`mt-6 flex flex-col gap-6 rounded-2xl border p-7 sm:p-9 lg:flex-row lg:items-center lg:justify-between transition-[border-color,background-color,box-shadow] duration-300 ${
            recommendedId === freeGuides.id
              ? 'border-[#B08D4A] bg-[#FFFDF9] shadow-[0_20px_50px_rgba(47,62,44,0.09)]'
              : 'border-[#141414]/12 bg-[#EFE4D2]/45 hover:border-[#B08D4A]/60 hover:bg-[#EFE4D2]/75'
          }`}
        >
          <div className="max-w-2xl space-y-2">
            <div className="flex items-center gap-2 text-xs text-[#6A6357]">
              <span className="font-medium text-[#85652A] tabular-nums">{freeGuides.index}</span>
              <span aria-hidden="true">·</span>
              <span>{freeGuides.priceLabel}</span>
              {recommendedId === freeGuides.id ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-[#2F3E2C]">Recommended match</span>
                </>
              ) : null}
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-normal tracking-[-0.02em] text-[#141414]">
              {freeGuides.name}
            </h3>
            <p className="text-sm sm:text-base text-[#4A453C]">
              {freeGuides.tagline} Includes the {freeGuides.bullets.join(', ')}.
            </p>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectProduct(freeGuides);
            }}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#141414]/25 bg-transparent px-6 py-3 text-sm font-medium text-[#141414] whitespace-nowrap shrink-0 transition-colors hover:border-[#2F3E2C] hover:bg-[#2F3E2C] hover:text-[#FAF3E8]"
          >
            <span>{freeGuides.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
