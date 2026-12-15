import { useEffect, useState, Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { useLenis } from '../../hooks/useLenis';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { FloatingActions } from './FloatingActions';
import { Preloader } from './Preloader';
import { CustomCursor } from './CustomCursor';
import { ScrollProgress } from './ScrollProgress';
import { PageTransition } from './PageTransition';

function RouteLoaderFallback() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-obsidian text-silver-300">
      <div className="space-y-3 text-center">
        <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-white/15 border-t-accent-400" />
        <p className="font-heading text-xs uppercase tracking-[0.2em] text-silver-400">Loading</p>
      </div>
    </div>
  );
}

export function Layout() {
  const location = useLocation();
  useLenis(location.pathname);
  const [headlightSweep, setHeadlightSweep] = useState(false);

  // Easter egg: pressing "H" outside form inputs triggers a brief headlight sweep
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'h' || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      setHeadlightSweep(true);
      window.setTimeout(() => setHeadlightSweep(false), 1400);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col bg-[#F4F6F9] text-[#0C0F14] dark:bg-obsidian dark:text-silver-50">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-accent-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-obsidian"
      >
        Skip to content
      </a>

      <div aria-hidden="true" className="noise-overlay fixed inset-0 z-10 pointer-events-none" />

      {headlightSweep && (
        <div
          aria-hidden="true"
          className="headlight-beam pointer-events-none fixed inset-y-0 left-0 z-[55] w-64 bg-gradient-to-r from-transparent via-accent-300/25 to-transparent blur-2xl"
        />
      )}

      <Preloader />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />

      <main id="main-content" className="flex-1 pt-16 lg:pt-[72px]">
        <AnimatePresence mode="wait">
          <PageTransition routeKey={location.pathname}>
            <Suspense fallback={<RouteLoaderFallback />}>
              <Outlet />
            </Suspense>
          </PageTransition>
        </AnimatePresence>
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
}
