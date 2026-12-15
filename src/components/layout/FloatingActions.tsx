import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS } from '../../data/business';
import { LINKS } from '../../data/links';
import { MagneticButton } from '../ui/MagneticButton';
import { cn } from '../../lib/cn';

export function FloatingActions() {
  const [nearFooter, setNearFooter] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setShowTop(y > 420);
      const docHeight = document.documentElement.scrollHeight;
      const winBottom = y + window.innerHeight;
      setNearFooter(docHeight - winBottom < 260);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Desktop floating cluster */}
      <div
        className={cn(
          'fixed bottom-6 right-6 z-30 hidden md:flex flex-col items-end gap-2.5 transition-all duration-300',
          nearFooter ? 'opacity-0 pointer-events-none translate-y-4' : 'opacity-100 translate-y-0'
        )}
      >
        {showTop && (
          <MagneticButton>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Scroll back to top"
              title="Back to top"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-white/90 text-[#0C0F14] shadow-deep-lift backdrop-blur-xl hover:border-accent-500 dark:border-white/15 dark:bg-steel/90 dark:text-silver-100"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </MagneticButton>
        )}

        <MagneticButton>
          <a
            href={BUSINESS.phoneHref}
            aria-label={`Call Sunny Motors Lekki on ${BUSINESS.phoneDisplay}`}
            title={`Call ${BUSINESS.phoneDisplay}`}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-black/15 bg-white/90 text-[#0C0F14] shadow-deep-lift backdrop-blur-xl hover:border-accent-500 dark:border-white/15 dark:bg-steel/90 dark:text-silver-100"
          >
            <Phone className="h-4 w-4" />
          </a>
        </MagneticButton>

        <MagneticButton>
          <a
            href={LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message Sunny Motors Lekki on WhatsApp"
            title="WhatsApp Sunny Motors"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-silver-100 to-silver-300 text-obsidian shadow-glow hover:scale-105 transition-transform"
          >
            <MessageCircle className="h-5 w-5" />
          </a>
        </MagneticButton>
      </div>

      {/* Compact mobile sticky bottom action bar (52px height <= 15% mobile sticky cap with 64px header) */}
      <div className="fixed bottom-0 left-0 right-0 z-30 flex md:hidden h-[52px] items-center border-t border-black/10 bg-white/95 px-3 gap-2 backdrop-blur-xl dark:border-white/10 dark:bg-obsidian/95">
        <a
          href={BUSINESS.phoneHref}
          className="flex flex-1 h-9 items-center justify-center gap-2 rounded-full border border-black/15 dark:border-white/15 font-heading text-xs font-semibold text-[#0C0F14] dark:text-silver-100 whitespace-nowrap"
        >
          <Phone className="h-3.5 w-3.5" />
          <span>Call {BUSINESS.phoneDisplay}</span>
        </a>
        <a
          href={LINKS.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary flex-1 !h-9 !py-0 !px-3 text-xs justify-center"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
