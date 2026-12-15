import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MessageCircle, X } from 'lucide-react';
import { BUSINESS } from '../../data/business';
import { LINKS } from '../../data/links';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

const MOBILE_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Models', to: '/models' },
  { label: 'Virtual Showroom', to: '/showroom' },
  { label: 'Vans & Minibuses', to: '/vans' },
  { label: 'Book a Test Drive', to: '/test-drive' },
  { label: 'After-Sales Service', to: '/services' },
  { label: 'Genuine Parts', to: '/parts' },
  { label: 'About & Weststar', to: '/about' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Visit & Contact', to: '/contact' },
];

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-white dark:bg-obsidian px-6 py-6 overflow-y-auto"
        >
          <div className="flex items-center justify-between">
            <span className="font-heading text-base font-bold tracking-[0.14em] text-[#0C0F14] dark:text-silver-50">
              {BUSINESS.wordmark}{' '}
              <span className="text-[11px] font-medium tracking-[0.18em] text-accent-600 dark:text-accent-300">
                {BUSINESS.wordmarkTag}
              </span>
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 dark:border-white/15 text-[#0C0F14] dark:text-silver-50"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile links" className="my-8 flex flex-col gap-1">
            {MOBILE_LINKS.map((item, idx) => (
              <motion.div
                key={item.to}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.04 * idx, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  to={item.to}
                  onClick={onClose}
                  className="flex min-h-[46px] items-center justify-between border-b border-black/5 dark:border-white/5 font-heading text-xl font-medium text-[#0C0F14] dark:text-silver-100 hover:text-accent-600 dark:hover:text-accent-300"
                >
                  <span>{item.label}</span>
                </Link>
              </motion.div>
            ))}
          </nav>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <a
              href={BUSINESS.phoneHref}
              className="btn-primary flex-1 justify-center text-xs"
            >
              <Phone className="h-4 w-4" />
              <span>Call Sales</span>
            </a>
            <a
              href={LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass flex-1 justify-center border border-black/15 dark:border-white/15 text-xs text-[#0C0F14] dark:text-silver-100"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
