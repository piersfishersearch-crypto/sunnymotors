import { useEffect, useRef } from 'react';
import { Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { IMAGES } from '../data/images';
import { SERVICE_OFFERINGS, SERVICE_TIMELINE } from '../data/services';
import { buildBreadcrumbSchema } from '../lib/schema';
import { gsap } from '../lib/gsap';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Button } from '../components/ui/Button';
import { ImageWithBlur } from '../components/ui/ImageWithBlur';
import { Reveal } from '../components/ui/Reveal';
import { Eyebrow, SectionHeading } from '../components/ui/SectionHeading';
import { Seo } from '../components/ui/Seo';
import { SpotlightCard } from '../components/ui/SpotlightCard';

export default function Services() {
  const lineRef = useRef<SVGLineElement | null>(null);
  const timelineWrapRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const line = lineRef.current;
    const wrap = timelineWrapRef.current;
    if (!line || !wrap || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { strokeDashoffset: 1000 },
        {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 75%',
            end: 'bottom 65%',
            scrub: 0.6,
          },
        }
      );
    }, timelineWrapRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <>
      <Seo
        title="After-Sales Service | Sunny Motors Limited (Lekki)"
        description="Scheduled maintenance, diagnostics, and after-sales workshop care at Sunny Motors Limited (Lekki), Mon–Fri 09:00–17:00."
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', item: '/' },
            { name: 'Services', item: '/services' },
          ]),
        ]}
      />

      <section className="bg-obsidian py-20 lg:py-28 text-silver-50">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:px-16">
          <div className="lg:col-span-6 space-y-5">
            <Eyebrow className="text-accent-300">After-Sales & Workshop</Eyebrow>
            <h1 className="font-display fluid-h1 font-semibold">
              Care built around genuine Mercedes-Benz standards.
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-silver-300">
              Our Lekki service desk coordinates routine maintenance, diagnostics, and genuine
              spare parts supplied via {BUSINESS.weststar.name}. Service phone:{' '}
              {BUSINESS.phoneDisplay}.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button as="link" to="/services/book" variant="primary" showArrow>
                Book a Service
              </Button>
              <Button as="a" href={BUSINESS.phoneHref} variant="secondary">
                <Phone className="h-4 w-4" />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[24px] border border-white/10">
              <ImageWithBlur image={IMAGES.serviceBay} priority className="aspect-[16/10] w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Animated 5-step timeline */}
      <section className="bg-[#F4F6F9] py-20 lg:py-28 dark:bg-graphite">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16 space-y-14">
          <SectionHeading
            eyebrow="Service Journey"
            title="Five clear steps from booking to pickup."
            description="Every appointment follows a transparent sequence so you know what to expect before arriving at Lekki Phase 1."
          />

          <div ref={timelineWrapRef} className="relative">
            {/* Animated SVG horizontal progress line on desktop */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 4"
              preserveAspectRatio="none"
              className="pointer-events-none hidden lg:block absolute top-8 left-0 right-0 h-1 w-full"
            >
              <line x1="0" y1="2" x2="1000" y2="2" stroke="rgba(127,176,255,0.18)" strokeWidth="2" />
              <line
                ref={lineRef}
                x1="0"
                y1="2"
                x2="1000"
                y2="2"
                stroke="#7FB0FF"
                strokeWidth="2"
                strokeDasharray="1000"
                strokeDashoffset="0"
              />
            </svg>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {SERVICE_TIMELINE.map((step) => (
                <Reveal key={step.step}>
                  <div className="relative rounded-2xl border border-black/10 bg-white p-6 h-full dark:border-white/10 dark:bg-obsidian">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-accent-500/40 bg-accent-500/10 font-heading text-xs font-semibold text-accent-600 dark:text-accent-300 tabular-nums">
                      {step.step}
                    </span>
                    <h3 className="mt-4 font-heading text-lg font-semibold text-[#0C0F14] dark:text-silver-50">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#454E5E] dark:text-silver-300">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service Cards */}
      <section className="bg-white py-20 lg:py-28 dark:bg-obsidian">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16 space-y-12">
          <SectionHeading
            eyebrow="Workshop Capabilities"
            title="How our Lekki team assists your vehicle."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {SERVICE_OFFERINGS.map((item) => (
              <SpotlightCard key={item.id} className="p-8 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <p className="font-display text-3xl text-silver-500 tabular-nums">
                    {item.number}.
                  </p>
                  <h3 className="font-heading text-xl font-semibold text-[#0C0F14] dark:text-silver-50">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#454E5E] dark:text-silver-300">
                    {item.summary}
                  </p>
                </div>
                <div>
                  <Button as="link" to={item.href} variant="secondary" showArrow>
                    {item.ctaLabel}
                  </Button>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
