import { useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS } from '../../data/business';
import { Button } from '../ui/Button';
import { useToast } from '../ui/Toast';
import { buildWhatsAppUrl } from '../../lib/whatsapp';

interface EnquiryFormShellProps {
  formTitle: string;
  submitLabel: string;
  whatsappUrl: string | null;
  onReset: () => void;
  hasErrors: boolean;
  isSubmitting: boolean;
  onSubmit: (e: React.FormEvent) => void;
  children: ReactNode;
}

export function EnquiryFormShell({
  formTitle,
  submitLabel,
  whatsappUrl,
  onReset,
  hasErrors,
  isSubmitting,
  onSubmit,
  children,
}: EnquiryFormShellProps) {
  if (whatsappUrl) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        role="status"
        aria-live="polite"
        className="rounded-[24px] border border-emerald-500/30 bg-emerald-500/5 p-8 space-y-6"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div className="space-y-2">
            <h3 className="font-heading text-xl font-semibold text-[#0C0F14] dark:text-silver-50">
              {formTitle} Ready
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-[#454E5E] dark:text-silver-300">
              Thank you. Our team will get back to you shortly. For a faster response, call{' '}
              {BUSINESS.phoneDisplay} or message us on WhatsApp.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            as="a"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Continue on WhatsApp</span>
          </Button>
          <Button as="a" href={BUSINESS.phoneHref} variant="secondary">
            <Phone className="h-4 w-4" />
            <span>Call now ({BUSINESS.phoneDisplay})</span>
          </Button>
          <Button type="button" variant="ghost" onClick={onReset}>
            Send another enquiry
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.form
      onSubmit={onSubmit}
      noValidate
      animate={hasErrors ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }}
      transition={{ duration: 0.35 }}
      className="rounded-[24px] border border-black/10 bg-white p-6 sm:p-10 space-y-6 dark:border-white/10 dark:bg-graphite"
    >
      {children}

      <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-[#454E5E] dark:text-silver-400">
          Showroom & Service hours: Mon–Fri, 09:00–17:00 WAT.
        </p>
        <Button type="submit" variant="primary" disabled={isSubmitting} showArrow>
          {isSubmitting ? 'Preparing...' : submitLabel}
        </Button>
      </div>
    </motion.form>
  );
}

export function useDealershipFormSubmit(heading: string) {
  const { showToast } = useToast();
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleValidSubmit = async (fields: Record<string, string | undefined>, honeypot?: string) => {
    if (honeypot && honeypot.trim().length > 0) {
      return;
    }
    setIsSubmitting(true);
    try {
      // TODO: Connect a real submission endpoint here (e.g. Formspree, EmailJS, or custom /api/enquiry).
      await new Promise((resolve) => setTimeout(resolve, 250));
      const url = buildWhatsAppUrl(fields, heading);
      setWhatsappUrl(url);
      showToast(
        'success',
        `Thank you. Our team will get back to you shortly. For a faster response, call ${BUSINESS.phoneDisplay} or message us on WhatsApp.`
      );
    } catch {
      showToast(
        'error',
        `Something went wrong. Please try again or call ${BUSINESS.phoneDisplay}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    whatsappUrl,
    isSubmitting,
    handleValidSubmit,
    resetSubmission: () => setWhatsappUrl(null),
  };
}

export const FIELD_INPUT_CLASS =
  'w-full rounded-xl border border-black/15 bg-[#F4F6F9] px-4 py-3 text-sm text-[#0C0F14] placeholder:text-[#5D687B] focus:border-accent-500 focus:outline-none focus:ring-2 focus:ring-accent-500/20 dark:border-white/15 dark:bg-obsidian dark:text-silver-50 dark:placeholder:text-silver-500 dark:focus:border-accent-400';

export const FIELD_LABEL_CLASS =
  'block font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#454E5E] dark:text-silver-300 mb-2';

export const FIELD_ERROR_CLASS = 'mt-1.5 text-xs text-rose-600 dark:text-rose-400';
