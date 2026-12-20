import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SectionEyebrow } from './ui/SectionEyebrow';
import { AnimatedCounter } from './ui/AnimatedCounter';
import { MagneticButton } from './ui/MagneticButton';

interface SponsorSectionProps {
  onOpenSponsorModal: () => void;
}

const PLACEMENT_STEPS = [
  {
    step: '01',
    title: 'Share your offer',
    text: 'Tell us about your product, audience fit, and the Saturday editions you have in mind.',
  },
  {
    step: '02',
    title: 'Review copy & date',
    text: 'We confirm fit, lock your date, and refine concise editorial placement copy that respects readers.',
  },
  {
    step: '03',
    title: 'Reach 200,000+ inboxes',
    text: 'Your sponsorship goes live Saturday at 8:15 a.m. ET, followed by a clean performance summary.',
  },
];

export const SponsorSection: React.FC<SponsorSectionProps> = ({ onOpenSponsorModal }) => {
  return (
    <section
      id="sponsor"
      className="relative bg-[#2F3E2C] text-[#F6EFE2] py-24 sm:py-32 lg:py-36"
    >
      {/* Subtle architectural hairline top border */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#D5B878]/45 to-transparent"
      />

      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8 space-y-6">
            <SectionEyebrow index="07" label="Sponsor the essay" tone="dark" />
            <h2 className="font-display text-[clamp(2.25rem,4.6vw,4.15rem)] font-normal leading-[1.04] tracking-[-0.03em] text-[#F6EFE2] [text-wrap:balance]">
              Get in front of 200,000+{' '}
              <span className="italic font-light text-[#D5B878]">solopreneurs</span> and
              entrepreneurs.
            </h2>
            <p className="max-w-2xl text-base sm:text-lg leading-[1.68] text-[#D5CBB8]">
              Place a thoughtful, clearly labeled sponsorship inside a calm weekly essay read by
              founders, consultants, operators, and independent builders.
            </p>
          </div>

          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <MagneticButton
              variant="cream"
              size="lg"
              cursorLabel="Inquire"
              onClick={onOpenSponsorModal}
              className="w-full sm:w-auto"
            >
              <span>Promote your business</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>

        {/* Three stat tiles */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#F6EFE2]/16 bg-[#243022] p-7 sm:p-8">
            <p className="font-display text-4xl sm:text-5xl font-light leading-none text-[#F6EFE2]">
              <AnimatedCounter end={200000} suffix="+" />
            </p>
            <p className="mt-3 text-sm text-[#D5CBB8]">Weekly readers subscribed</p>
          </div>

          <div className="rounded-2xl border border-[#F6EFE2]/16 bg-[#243022] p-7 sm:p-8">
            <p className="font-display text-4xl sm:text-5xl font-light leading-none text-[#D5B878]">
              <AnimatedCounter end={51} suffix="%" />
            </p>
            <p className="mt-3 text-sm text-[#D5CBB8]">Average email open rate</p>
          </div>

          <div className="rounded-2xl border border-[#D5B878]/35 bg-[#243022] p-7 sm:p-8">
            <p className="font-display text-4xl sm:text-5xl font-light leading-none text-[#F6EFE2] tabular-nums">
              From $2,500
            </p>
            <p className="mt-3 text-sm text-[#D5CBB8]">Single-issue placement</p>
          </div>
        </div>

        {/* 3-step placement process */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#F6EFE2]/14 pt-12 md:grid-cols-3 md:gap-12">
          {PLACEMENT_STEPS.map((item) => (
            <div key={item.step} className="space-y-3">
              <span className="text-xs font-medium tracking-[0.14em] text-[#D5B878] tabular-nums">
                {item.step}
              </span>
              <h3 className="font-display text-2xl font-normal tracking-[-0.015em] text-[#F6EFE2]">
                {item.title}
              </h3>
              <p className="text-sm leading-[1.68] text-[#D5CBB8]">{item.text}</p>
            </div>
          ))}
        </div>

        {/* Small non-endorsement disclosure note */}
        <p className="mt-12 border-t border-[#F6EFE2]/12 pt-6 text-xs leading-relaxed text-[#D5CBB8]/85">
          Note: Sponsorships are clearly labeled as paid placements. Inclusion in The Saturday
          Essay should not be interpreted as a personal endorsement of any sponsor’s product or
          service.
        </p>
      </div>
    </section>
  );
};
