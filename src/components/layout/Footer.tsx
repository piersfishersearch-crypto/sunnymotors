import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ExternalLink, Instagram, MapPin, Phone } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { BUSINESS } from '../../data/business';
import { LINKS } from '../../data/links';
import { FOOTER_COLUMNS } from '../../data/navigation';

export function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });
  const wordmarkFill = useTransform(scrollYProgress, [0.1, 0.85], [0.14, 1]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      ref={footerRef}
      className="relative border-t border-black/10 bg-[#E9EDF3] pt-20 pb-24 md:pb-12 text-[#0C0F14] dark:border-white/10 dark:bg-obsidian dark:text-silver-100"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-5">
            <div className="inline-flex items-baseline gap-2">
              <span className="font-heading text-xl font-bold tracking-[0.16em] text-[#0C0F14] dark:text-silver-50">
                {BUSINESS.wordmark}
              </span>
              <span className="font-heading text-xs font-semibold tracking-[0.2em] text-accent-600 dark:text-accent-300">
                {BUSINESS.wordmarkTag}
              </span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#454E5E] dark:text-silver-400">
              {BUSINESS.tagline} Accredited dealership under {BUSINESS.weststar.name}.
            </p>
            <div className="space-y-2.5 text-sm text-[#454E5E] dark:text-silver-300">
              <p className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-accent-500 dark:text-accent-400 mt-0.5" />
                <span>{BUSINESS.address}</span>
              </p>
              <p className="flex items-center gap-2.5 tabular-nums">
                <Phone className="h-4 w-4 shrink-0 text-accent-500 dark:text-accent-400" />
                <a href={BUSINESS.phoneHref} className="hover:text-accent-600 dark:hover:text-accent-300">
                  {BUSINESS.phoneDisplay}
                </a>
              </p>
              <p className="text-xs text-silver-600 dark:text-silver-400">
                Hours: {BUSINESS.hours.summary} · Sat & Sun Closed
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-black/15 px-4 py-2 text-xs font-medium hover:border-accent-500 dark:border-white/15 dark:hover:border-accent-400"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>{BUSINESS.instagramHandle}</span>
              </a>
              <a
                href={LINKS.officialDealerPage}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-black/15 px-4 py-2 text-xs font-medium hover:border-accent-500 dark:border-white/15 dark:hover:border-accent-400"
              >
                <span>Official Dealer Page</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="space-y-4">
                <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-[#454E5E] dark:text-silver-400">
                  {col.title}
                </h2>
                <ul className="space-y-2.5 text-sm">
                  {col.links.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="text-[#0C0F14]/80 hover:text-accent-600 dark:text-silver-300 dark:hover:text-accent-300 transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Giant scroll-filled wordmark */}
        <div className="mt-16 overflow-hidden border-y border-black/10 dark:border-white/10 py-6">
          <motion.p
            style={{ opacity: wordmarkFill }}
            className="font-display text-center text-[clamp(2.5rem,9vw,8.5rem)] font-semibold leading-none tracking-[-0.03em] text-[#0C0F14] dark:text-gradient-chrome select-none"
          >
            SUNNY MOTORS LEKKI
          </motion.p>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-[#454E5E] dark:text-silver-400">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}. Independent dealership website.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link to="/sources" className="hover:text-accent-600 dark:hover:text-accent-300 underline-offset-4 hover:underline">
              Sources & Official Links
            </Link>
            <a
              href={LINKS.mercedesNigeriaHome}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent-600 dark:hover:text-accent-300"
            >
              Mercedes-Benz Nigeria
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-full border border-black/15 px-3 py-1.5 text-xs font-medium hover:border-accent-500 dark:border-white/15 dark:hover:border-accent-400"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
