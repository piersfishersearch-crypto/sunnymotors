import { motion } from 'motion/react';
import { Button } from '../components/ui/Button';
import { Eyebrow } from '../components/ui/SectionHeading';
import { Seo } from '../components/ui/Seo';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function NotFound() {
  const reducedMotion = useReducedMotion();

  return (
    <>
      <Seo
        title="Page Not Found | Sunny Motors Limited (Lekki)"
        description="The requested page could not be found on Sunny Motors Limited (Lekki)."
      />

      <section className="flex min-h-[75vh] items-center justify-center bg-obsidian px-4 py-20 text-silver-50">
        <div className="mx-auto max-w-2xl text-center space-y-6">
          <Eyebrow className="text-accent-300">Error 404</Eyebrow>
          <h1 className="font-display text-5xl sm:text-7xl font-semibold">Route Not Found</h1>

          <div className="mx-auto max-w-sm py-4">
            <svg viewBox="0 0 360 110" fill="none" className="w-full h-auto" aria-hidden="true">
              <motion.path
                d="M28 76 L58 52 C82 34 114 26 154 26 L216 26 C250 26 278 40 302 58 L332 66 C340 68 344 74 344 82 L302 82 M124 82 L244 82 M24 82 L56 82"
                stroke="#E9EDF3"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={reducedMotion ? undefined : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              />
              <circle cx="90" cy="82" r="22" stroke="#7FB0FF" strokeWidth="2.5" />
              <circle cx="274" cy="82" r="22" stroke="#7FB0FF" strokeWidth="2.5" />
            </svg>
          </div>

          <p className="text-base text-silver-300">
            The page you followed may have moved or does not exist. Return to the Lekki showroom
            home page or explore our model lineup.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button as="link" to="/" variant="primary" showArrow>
              Back to Home
            </Button>
            <Button as="link" to="/models" variant="secondary">
              Explore Models
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
