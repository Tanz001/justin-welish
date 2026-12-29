import React, { useId, useState } from 'react';
import { ArrowRight, AlertCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface EmailCaptureFormProps {
  buttonLabel?: string;
  placeholder?: string;
  helperText?: string;
  successTitle?: string;
  successBody?: string;
  theme?: 'light' | 'dark';
  size?: 'md' | 'lg';
  source: 'hero' | 'essay' | 'book' | 'final-cta' | 'guides-modal';
  onSuccess?: (email: string) => void;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const EmailCaptureForm: React.FC<EmailCaptureFormProps> = ({
  buttonLabel = 'Subscribe free',
  placeholder = 'you@domain.com',
  helperText,
  successTitle = 'You’re in. Check your inbox.',
  successBody = 'The next issue arrives Saturday at 8:15 a.m. ET, with your three starter guides waiting now.',
  theme = 'light',
  size = 'md',
  source,
  onSuccess,
}) => {
  const inputId = useId();
  const errorId = useId();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setStatus('error');
      setErrorMessage('Enter your email address to join.');
      return;
    }

    if (!EMAIL_RE.test(trimmed)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address (for example, alex@company.com).');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      // TODO: Replace this simulated request with your real email provider API endpoint
      // (e.g., ConvertKit / Kit, Beehiiv, MailerLite, or a server route at /api/subscribe).
      await new Promise((resolve) => setTimeout(resolve, 680));
      void source;
      setStatus('success');
      onSuccess?.(trimmed);
    } catch {
      setStatus('error');
      setErrorMessage('Something went wrong. Please try again.');
    }
  };

  const isDark = theme === 'dark';

  const containerClasses = isDark
    ? 'bg-white border-white focus-within:ring-4 focus-within:ring-white/35'
    : 'bg-white border-[#101B30]/25 focus-within:border-[#101B30] focus-within:ring-4 focus-within:ring-[#14284B]/12';

  const inputClasses = 'text-[#101B30] placeholder:text-[#54627A]';

  const buttonClasses = isDark
    ? 'bg-[#14284B] text-white hover:bg-[#0E1D38]'
    : 'bg-[#DB2B16] text-white hover:bg-[#B82210]';

  const helperClasses = isDark ? 'text-white' : 'text-[#54627A]';

  const sizePad = size === 'lg' ? 'p-2 sm:p-2.5' : 'p-1.5';
  const inputSize = size === 'lg' ? 'px-5 py-3.5 text-base sm:text-lg' : 'px-4 py-2.5 text-base';
  const btnSize = size === 'lg' ? 'px-6 sm:px-8 py-3.5 text-sm sm:text-base' : 'px-5 py-2.5 text-sm';

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            role="status"
            aria-live="polite"
            className={`flex items-start gap-4 rounded-2xl border p-5 ${
              isDark
                ? 'bg-[#14284B] border-[#14284B] text-white'
                : 'bg-[#DCEAF7]/70 border-[#DB2B16]/45 text-[#101B30]'
            }`}
          >
            <div
              className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                isDark ? 'bg-[#9CC4EC]/20' : 'bg-[#14284B]/10'
              }`}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                <motion.path
                  d="M5 12.5L9.5 17L19 7.5"
                  stroke={isDark ? '#9CC4EC' : '#14284B'}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                />
              </svg>
            </div>
            <div className="space-y-1">
              <p className="text-lg font-bold leading-snug">{successTitle}</p>
              <p className={`text-sm leading-relaxed ${helperClasses}`}>{successBody}</p>
              <button
                type="button"
                onClick={() => {
                  setEmail('');
                  setStatus('idle');
                }}
                className={`mt-2 inline-block text-xs font-medium underline underline-offset-4 transition-colors ${
                  isDark ? 'text-[#9CC4EC] hover:text-[#FFFFFF]' : 'text-[#B82210] hover:text-[#101B30]'
                }`}
              >
                Use a different email
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full"
          >
            <label htmlFor={inputId} className="sr-only">
              Email address
            </label>
            <div
              className={`flex flex-col sm:flex-row sm:items-center gap-2 rounded-2xl sm:rounded-full border transition-colors duration-200 ${containerClasses} ${sizePad}`}
            >
              <input
                id={inputId}
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === 'error') {
                    setStatus('idle');
                    setErrorMessage('');
                  }
                }}
                placeholder={placeholder}
                aria-invalid={status === 'error'}
                aria-describedby={status === 'error' ? errorId : undefined}
                className={`w-full flex-1 bg-transparent outline-none ${inputClasses} ${inputSize}`}
              />
              <button
                type="submit"
                disabled={status === 'loading'}
               
                className={`inline-flex items-center justify-center gap-2 rounded-xl sm:rounded-full font-medium whitespace-nowrap shrink-0 transition-[background-color,transform] duration-200 active:scale-[0.98] disabled:opacity-70 ${buttonClasses} ${btnSize}`}
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Joining...</span>
                  </>
                ) : (
                  <>
                    <span>{buttonLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>

            {status === 'error' && errorMessage ? (
              <p
                id={errorId}
                role="alert"
                className={`mt-2.5 flex items-center gap-1.5 text-sm font-medium ${
                  isDark ? 'text-white' : 'text-[#B82210]'
                }`}
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errorMessage}</span>
              </p>
            ) : null}

            {helperText ? (
              <p className={`mt-3 text-sm leading-relaxed ${helperClasses}`}>{helperText}</p>
            ) : null}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};
