import { motion } from 'motion/react';
import { BUSINESS } from '../data/business';
import { buildBreadcrumbSchema } from '../lib/schema';
import { PartsForm } from '../components/forms/PartsForm';
import { Eyebrow } from '../components/ui/SectionHeading';
import { Seo } from '../components/ui/Seo';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function Parts() {
  const reducedMotion = useReducedMotion();

  return (
    <>
      <Seo
        title="Genuine Spare Parts | Sunny Motors Limited (Lekki)"
        description="Enquire about genuine Mercedes-Benz spare parts supplied through Weststar Associates Limited at Sunny Motors Limited (Lekki)."
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', item: '/' },
            { name: 'Genuine Spare Parts', item: '/parts' },
          ]),
        ]}
      />

      <section className="bg-obsidian py-20 lg:py-24 text-silver-50">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:px-16">
          <div className="lg:col-span-6 space-y-5">
            <Eyebrow className="text-accent-300">Weststar Supply Chain</Eyebrow>
            <h1 className="font-display fluid-h1 font-semibold">Genuine Spare Parts</h1>
            <p className="text-base sm:text-lg leading-relaxed text-silver-300">
              Genuine Mercedes-Benz spare parts in Nigeria are supplied through{' '}
              {BUSINESS.weststar.name}, the authorized general distributor operating since{' '}
              {BUSINESS.weststar.operatingSince}. Submit your vehicle model and required component
              below to confirm availability with our Lekki team.
            </p>
          </div>

          {/* Animated exploded-view style generic car schematic SVG */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="w-full rounded-[24px] border border-white/10 bg-graphite/80 p-8">
              <svg
                viewBox="0 0 560 240"
                fill="none"
                aria-label="Technical vehicle schematic"
                className="w-full h-auto"
              >
                {/* Grid lines */}
                <line x1="20" y1="196" x2="540" y2="196" stroke="#2F3642" strokeWidth="1" />
                <line x1="80" y1="30" x2="80" y2="210" stroke="#1C212A" strokeDasharray="4 4" />
                <line x1="480" y1="30" x2="480" y2="210" stroke="#1C212A" strokeDasharray="4 4" />

                {/* Floating upper body outline */}
                <motion.path
                  d="M72 132 L114 102 C145 78 190 66 248 66 L328 66 C378 66 416 86 446 112 L488 124 C502 128 510 138 510 152 L510 162 L442 162 M174 162 L354 162 M60 162 L92 162"
                  stroke="#E9EDF3"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={reducedMotion ? undefined : { pathLength: 0, opacity: 0.4 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                />

                {/* Chassis subframe line */}
                <motion.path
                  d="M96 176 L474 176"
                  stroke="#7FB0FF"
                  strokeWidth="1.5"
                  strokeDasharray="6 4"
                  initial={reducedMotion ? undefined : { opacity: 0 }}
                  animate={{ opacity: 0.8 }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                />

                {/* Front & Rear wheel assemblies */}
                <motion.g
                  initial={reducedMotion ? undefined : { y: 8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                >
                  <circle cx="134" cy="164" r="34" stroke="#B7C0CE" strokeWidth="2" />
                  <circle cx="134" cy="164" r="18" stroke="#7FB0FF" strokeWidth="1.5" />
                  <circle cx="398" cy="164" r="34" stroke="#B7C0CE" strokeWidth="2" />
                  <circle cx="398" cy="164" r="18" stroke="#7FB0FF" strokeWidth="1.5" />
                </motion.g>

                {/* Callout markers */}
                <circle cx="240" cy="66" r="4" fill="#7FB0FF" />
                <line x1="240" y1="66" x2="240" y2="34" stroke="#7FB0FF" strokeWidth="1" />
                <text x="248" y="40" fill="#97A2B4" fontSize="11" fontFamily="Sora, sans-serif">
                  BODY & GLAZING
                </text>

                <circle cx="398" cy="130" r="4" fill="#7FB0FF" />
                <line x1="398" y1="130" x2="430" y2="48" stroke="#7FB0FF" strokeWidth="1" />
                <text x="436" y="52" fill="#97A2B4" fontSize="11" fontFamily="Sora, sans-serif">
                  SUSPENSION & BRAKES
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F4F6F9] py-16 sm:py-24 dark:bg-obsidian">
        <div className="mx-auto max-w-4xl px-4 sm:px-8">
          <div className="mb-8 space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0C0F14] dark:text-silver-50">
              Enquire About Genuine Parts
            </h2>
            <p className="text-sm sm:text-base text-[#454E5E] dark:text-silver-300">
              Provide your vehicle model and VIN where available so our parts desk can verify exact
              compatibility.
            </p>
          </div>
          <PartsForm />
        </div>
      </section>
    </>
  );
}
