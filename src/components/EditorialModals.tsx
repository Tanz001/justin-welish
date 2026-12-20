import React, { useEffect, useState } from 'react';
import { X, AlertCircle, Loader2, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { EssaySample, ProductItem } from '../data/content';
import { EmailCaptureForm } from './ui/EmailCaptureForm';

const ModalShell: React.FC<{
  open: boolean;
  onClose: () => void;
  titleId: string;
  children: React.ReactNode;
}> = ({ open, onClose, titleId, children }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#141414]/65 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl border border-[#141414]/15 bg-[#FAF3E8] p-6 sm:p-9 text-[#141414] shadow-[0_32px_90px_rgba(20,20,20,0.28)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#141414]/15 text-[#4A453C] transition-colors hover:bg-[#EFE4D2] hover:text-[#141414]"
            >
              <X className="h-4 w-4" />
            </button>
            {children}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
};

export const EssayReaderModal: React.FC<{
  essay: EssaySample | null;
  onClose: () => void;
}> = ({ essay, onClose }) => {
  return (
    <ModalShell open={Boolean(essay)} onClose={onClose} titleId="essay-modal-title">
      {essay ? (
        <div className="space-y-6 pr-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#6A6357] pr-10">
            <span className="font-medium text-[#85652A] tabular-nums">{essay.issue}</span>
            <span aria-hidden="true">·</span>
            <span>{essay.category}</span>
            <span aria-hidden="true">·</span>
            <span>{essay.readTime}</span>
          </div>

          <h3
            id="essay-modal-title"
            className="font-display text-2xl sm:text-4xl font-normal leading-[1.12] tracking-[-0.025em] text-[#141414]"
          >
            {essay.title}
          </h3>

          <div className="border-t border-[#141414]/12 pt-5 space-y-4">
            {essay.excerpt.map((para, i) => (
              <p
                key={i}
                className={`text-[0.98rem] leading-[1.78] text-[#2B2721] ${
                  i === 0
                    ? 'first-letter:font-display first-letter:text-5xl first-letter:float-left first-letter:mr-2.5 first-letter:leading-[0.85] first-letter:text-[#2F3E2C]'
                    : ''
                }`}
              >
                {para}
              </p>
            ))}
          </div>

          <div className="rounded-xl border border-[#141414]/10 bg-[#EFE4D2]/70 p-5 sm:p-6 space-y-3">
            <p className="font-display text-lg text-[#141414]">
              Read the full essay every Saturday morning.
            </p>
            <EmailCaptureForm
              source="essay"
              buttonLabel="Subscribe free"
              placeholder="you@domain.com"
            />
          </div>
        </div>
      ) : null}
    </ModalShell>
  );
};

export const ProductDetailModal: React.FC<{
  product: ProductItem | null;
  onClose: () => void;
}> = ({ product, onClose }) => {
  return (
    <ModalShell open={Boolean(product)} onClose={onClose} titleId="product-modal-title">
      {product ? (
        <div className="space-y-6 pr-2">
          <div className="flex items-center gap-2 text-xs text-[#6A6357] pr-10">
            <span className="font-medium text-[#85652A] tabular-nums">{product.index}</span>
            <span aria-hidden="true">·</span>
            <span>{product.priceLabel}</span>
          </div>

          <h3
            id="product-modal-title"
            className="font-display text-2xl sm:text-3xl font-normal leading-[1.15] tracking-[-0.025em] text-[#141414]"
          >
            {product.name}
          </h3>

          <p className="text-sm sm:text-base leading-[1.7] text-[#4A453C]">{product.details}</p>

          <ul className="space-y-2.5 border-y border-[#141414]/10 py-5">
            {product.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2.5 text-sm text-[#141414]">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#85652A]" aria-hidden="true" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          {product.id === 'free-guides' ? (
            <div className="space-y-3">
              <p className="text-sm font-medium text-[#141414]">
                Enter your email to receive all three starter guides free:
              </p>
              <EmailCaptureForm
                source="guides-modal"
                buttonLabel="Send the guides"
                placeholder="you@domain.com"
              />
            </div>
          ) : (
            <div className="space-y-3 rounded-xl border border-[#141414]/10 bg-[#EFE4D2]/70 p-5">
              <p className="text-sm font-medium text-[#141414]">
                Get the syllabus &amp; launch link via email
              </p>
              <p className="text-xs text-[#4A453C]">
                Replace this form with your live checkout URL (e.g., Kajabi, ThriveCart, or
                Stripe) when publishing.
              </p>
              <EmailCaptureForm
                source="guides-modal"
                buttonLabel="Send syllabus"
                placeholder="you@domain.com"
                successTitle="Syllabus sent to your inbox."
                successBody="TODO: Connect this CTA directly to your live checkout or product page."
              />
            </div>
          )}
        </div>
      ) : null}
    </ModalShell>
  );
};

export const SponsorInquiryModal: React.FC<{
  open: boolean;
  onClose: () => void;
}> = ({ open, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !company.trim()) {
      setStatus('error');
      setError('Please include your name and company or product name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setStatus('error');
      setError('Please enter a valid work email address.');
      return;
    }

    setStatus('loading');
    setError('');
    // TODO: Wire sponsorship inquiries to your real CRM, email API, or /api/sponsor endpoint.
    await new Promise((resolve) => setTimeout(resolve, 750));
    setStatus('success');
  };

  const resetAndClose = () => {
    onClose();
    setTimeout(() => {
      setStatus('idle');
      setError('');
      setName('');
      setEmail('');
      setCompany('');
      setMessage('');
    }, 260);
  };

  return (
    <ModalShell open={open} onClose={resetAndClose} titleId="sponsor-modal-title">
      <div className="space-y-5 pr-2">
        <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#85652A]">
          Sponsorship inquiry · From $2,500
        </p>
        <h3
          id="sponsor-modal-title"
          className="font-display text-2xl sm:text-3xl font-normal tracking-[-0.025em] text-[#141414]"
        >
          Promote your business in The Saturday Essay.
        </h3>

        {status === 'success' ? (
          <div className="rounded-xl border border-[#B08D4A]/45 bg-[#EFE4D2]/70 p-6 space-y-3" role="status">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2F3E2C]/12">
              <Check className="h-5 w-5 text-[#2F3E2C]" />
            </div>
            <p className="font-display text-xl text-[#141414]">Inquiry received.</p>
            <p className="text-sm leading-relaxed text-[#4A453C]">
              Thanks, {name}. In production, this sends directly to the sponsorship desk with open
              Saturday dates and audience fit confirmation.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-2 inline-flex rounded-full bg-[#141414] px-5 py-2.5 text-xs font-medium text-[#FAF3E8]"
            >
              Return to page
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="sp-name" className="block text-xs font-medium text-[#4A453C] mb-1.5">
                  Your name
                </label>
                <input
                  id="sp-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Morgan"
                  className="w-full rounded-xl border border-[#141414]/18 bg-[#FFFDF9] px-4 py-2.5 text-sm outline-none focus:border-[#B08D4A]"
                />
              </div>
              <div>
                <label htmlFor="sp-email" className="block text-xs font-medium text-[#4A453C] mb-1.5">
                  Work email
                </label>
                <input
                  id="sp-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="w-full rounded-xl border border-[#141414]/18 bg-[#FFFDF9] px-4 py-2.5 text-sm outline-none focus:border-[#B08D4A]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="sp-company" className="block text-xs font-medium text-[#4A453C] mb-1.5">
                Company or product URL
              </label>
              <input
                id="sp-company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="https://yourcompany.com"
                className="w-full rounded-xl border border-[#141414]/18 bg-[#FFFDF9] px-4 py-2.5 text-sm outline-none focus:border-[#B08D4A]"
              />
            </div>

            <div>
              <label htmlFor="sp-msg" className="block text-xs font-medium text-[#4A453C] mb-1.5">
                Preferred dates &amp; brief note
              </label>
              <textarea
                id="sp-msg"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share what you’re offering and when you’d like to run."
                className="w-full rounded-xl border border-[#141414]/18 bg-[#FFFDF9] px-4 py-2.5 text-sm outline-none focus:border-[#B08D4A] resize-none"
              />
            </div>

            {status === 'error' && error ? (
              <p role="alert" className="flex items-center gap-1.5 text-xs font-medium text-[#8C2D19]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </p>
            ) : null}

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2">
              <p className="text-[11px] text-[#6A6357]">
                Sponsorships do not imply endorsement.
              </p>
              <button
                type="submit"
                disabled={status === 'loading'}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2F3E2C] px-6 py-3 text-sm font-medium text-[#FAF3E8] transition-colors hover:bg-[#141414] disabled:opacity-70"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <span>Send inquiry</span>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </ModalShell>
  );
};
