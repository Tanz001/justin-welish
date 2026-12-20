import React from 'react';
import { ArrowUp } from 'lucide-react';
import { NAV_LINKS } from '../data/content';

interface FooterProps {
  scrollProgress: number;
  onNavigate: (href: string) => void;
}

const SocialLinks = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
      </svg>
    ),
  },
  {
    name: 'X',
    href: 'https://x.com',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: 'Substack',
    href: 'https://substack.com',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" />
      </svg>
    ),
  },
];

export const Footer: React.FC<FooterProps> = ({ scrollProgress, onNavigate }) => {
  const radius = 21;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - Math.min(Math.max(scrollProgress, 0), 1));

  return (
    <footer className="bg-[#243022] text-[#F6EFE2] border-t border-[#F6EFE2]/12">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-14 sm:py-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          {/* Wordmark */}
          <div className="space-y-2.5">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#top');
              }}
              className="inline-flex items-baseline gap-2.5 text-[#F6EFE2]"
            >
              <span className="font-display text-3xl font-medium tracking-[-0.04em]">
                tse<span className="text-[#D5B878]">.</span>
              </span>
              <span className="text-sm text-[#D5CBB8]">Justin Welsh</span>
            </a>
            <p className="text-xs text-[#D5CBB8]/80">
              One essay, every Saturday. Five minutes, no noise.
            </p>
          </div>

          {/* Nav mirror */}
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 sm:gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.href);
                }}
                className="text-sm text-[#D5CBB8] transition-colors hover:text-[#D5B878] whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Back to top with circular scroll-progress ring */}
          <button
            type="button"
            onClick={() => onNavigate('#top')}
            data-cursor="Top"
            aria-label="Scroll back to top"
            className="group relative inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-[#F6EFE2] transition-colors hover:text-[#D5B878]"
          >
            <svg viewBox="0 0 48 48" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
              <circle
                cx="24"
                cy="24"
                r={radius}
                fill="none"
                stroke="rgba(246,239,226,0.16)"
                strokeWidth="1.5"
              />
              <circle
                cx="24"
                cy="24"
                r={radius}
                fill="none"
                stroke="#D5B878"
                strokeWidth="1.75"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                strokeLinecap="round"
              />
            </svg>
            <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-[#F6EFE2]/12 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#D5CBB8]/75">
            &copy; {new Date().getFullYear()} Justin Welsh. All rights reserved. Update social links
            and legal policies before launch.
          </p>

          <div className="flex items-center gap-3">
            {SocialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F6EFE2]/16 text-[#D5CBB8] transition-colors hover:border-[#D5B878] hover:text-[#D5B878]"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
