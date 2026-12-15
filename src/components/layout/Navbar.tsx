import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Moon, Phone, Sun, ChevronDown } from 'lucide-react';
import { BUSINESS } from '../../data/business';
import { cn } from '../../lib/cn';
import { OpenNowBadge } from '../ui/Badge';
import { MegaMenu } from './MegaMenu';
import { MobileMenu } from './MobileMenu';

const NAV_ITEMS = [
  { label: 'Models', to: '/models', mega: 'models' as const },
  { label: 'Showroom', to: '/showroom' },
  { label: 'Services', to: '/services', mega: 'services' as const },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const location = useLocation();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeMega, setActiveMega] = useState<'models' | 'services' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof document === 'undefined') return true;
    return document.documentElement.classList.contains('dark');
  });
  const lastY = useRef(0);

  useEffect(() => {
    setActiveMega(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y > 140 && y > lastY.current + 6) {
        setHidden(true);
        setActiveMega(null);
      } else if (y < lastY.current - 6 || y < 80) {
        setHidden(false);
      }
      lastY.current = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleTheme = (event: React.MouseEvent<HTMLButtonElement>) => {
    const nextDark = !isDark;
    const apply = () => {
      document.documentElement.classList.toggle('dark', nextDark);
      const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
      if (meta) meta.content = nextDark ? '#06070A' : '#F4F6F9';
      setIsDark(nextDark);
    };

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (!doc.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      apply();
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = doc.startViewTransition(apply);
    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${maxRadius}px at ${x}px ${y}px)`],
          },
          {
            duration: 500,
            easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      })
      .catch(() => {
        // Fallback already applied
      });
  };

  return (
    <>
      <header
        onMouseLeave={() => setActiveMega(null)}
        className={cn(
          'fixed top-0 left-0 right-0 z-40 transition-transform duration-400 ease-expo-out',
          hidden ? '-translate-y-full' : 'translate-y-0',
          scrolled
            ? 'glass-strong border-b border-black/10 dark:border-white/10'
            : 'bg-gradient-to-b from-obsidian/80 via-obsidian/40 to-transparent border-b border-transparent'
        )}
      >
        <div className="mx-auto flex h-16 lg:h-[72px] max-w-[1440px] items-center justify-between gap-4 sm:gap-8 px-4 sm:px-8 lg:px-16">
          {/* Zone 1: Wordmark */}
          <Link
            to="/"
            className="inline-flex items-baseline gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 rounded-sm"
          >
            <span
              className={cn(
                'font-heading text-sm sm:text-base font-bold tracking-[0.16em]',
                scrolled ? 'text-[#0C0F14] dark:text-silver-50' : 'text-silver-50'
              )}
            >
              {BUSINESS.wordmark}
            </span>
            <span className="font-heading text-[10px] font-semibold tracking-[0.22em] text-accent-400">
              {BUSINESS.wordmarkTag}
            </span>
          </Link>

          {/* Zone 2: Navigation links */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.to);
              return (
                <div
                  key={item.to}
                  className="relative py-2"
                  onMouseEnter={() => setActiveMega(item.mega ?? null)}
                >
                  <Link
                    to={item.to}
                    onFocus={() => setActiveMega(item.mega ?? null)}
                    className={cn(
                      'inline-flex items-center gap-1 font-heading text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 rounded-sm',
                      scrolled
                        ? isActive
                          ? 'text-[#0C0F14] dark:text-silver-50'
                          : 'text-[#454E5E] hover:text-[#0C0F14] dark:text-silver-300 dark:hover:text-silver-50'
                        : isActive
                          ? 'text-silver-50'
                          : 'text-silver-300 hover:text-silver-50'
                    )}
                  >
                    <span>{item.label}</span>
                    {item.mega && (
                      <ChevronDown
                        className={cn(
                          'h-3.5 w-3.5 transition-transform duration-200',
                          activeMega === item.mega && 'rotate-180'
                        )}
                      />
                    )}
                  </Link>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent-400"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </div>
              );
            })}
          </nav>

          {/* Zone 3: Live status, theme toggle, Call Sales CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <OpenNowBadge
              compact
              className={cn(
                'hidden xl:inline-flex',
                !scrolled && 'text-silver-200 dark:text-silver-200'
              )}
            />

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className={cn(
                'inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400',
                scrolled
                  ? 'border-black/15 text-[#0C0F14] hover:bg-black/5 dark:border-white/15 dark:text-silver-100 dark:hover:bg-white/10'
                  : 'border-white/20 text-silver-100 hover:bg-white/10'
              )}
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href={BUSINESS.phoneHref}
              className="btn-primary !py-2.5 !px-4 text-xs sm:text-sm hidden sm:inline-flex"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Call Sales</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className={cn(
                'inline-flex h-11 w-11 items-center justify-center rounded-full border lg:hidden',
                scrolled
                  ? 'border-black/15 text-[#0C0F14] dark:border-white/15 dark:text-silver-100'
                  : 'border-white/20 text-silver-100'
              )}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {activeMega && (
            <MegaMenu menuKey={activeMega} onClose={() => setActiveMega(null)} />
          )}
        </AnimatePresence>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
