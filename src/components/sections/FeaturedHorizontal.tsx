import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { MODELS } from '../../data/models';
import { gsap } from '../../lib/gsap';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { Button } from '../ui/Button';
import { ImageWithBlur } from '../ui/ImageWithBlur';
import { SectionHeading } from '../ui/SectionHeading';

export function FeaturedHorizontal() {
  const featured = MODELS.filter((m) => m.featured);
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(1);

  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || reducedMotion || !isDesktop) return;

    const ctx = gsap.context(() => {
      const getScrollWidth = () => Math.max(0, track.scrollWidth - window.innerWidth + 128);

      gsap.to(track, {
        x: () => -getScrollWidth(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          end: () => `+=${Math.max(900, getScrollWidth())}`,
          onUpdate: (self) => {
            const idx = Math.min(
              featured.length,
              Math.max(1, Math.round(self.progress * (featured.length - 1)) + 1)
            );
            setActiveIndex(idx);
          },
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [featured.length, reducedMotion, isDesktop]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F4F6F9] py-20 lg:py-28 dark:bg-obsidian"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16 mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Featured Lineup"
          title="Passenger cars and executive vans."
          description="Explore Mercedes-Benz models represented at our Lekki Phase 1 showroom. Contact us to confirm current showroom availability."
        />

        <div className="flex items-center gap-6">
          <div className="hidden lg:block font-heading text-sm text-[#454E5E] dark:text-silver-400 tabular-nums">
            <span className="text-[#0C0F14] dark:text-silver-50 font-semibold">
              {String(activeIndex).padStart(2, '0')}
            </span>{' '}
            / {String(featured.length).padStart(2, '0')}
          </div>
          <Button as="link" to="/models" variant="secondary" showArrow>
            All Models
          </Button>
        </div>
      </div>

      {/* Desktop GSAP horizontal track / Mobile snap-x row */}
      <div
        ref={trackRef}
        className="flex gap-6 px-4 sm:px-8 lg:px-16 overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none scrollbar-hide"
      >
        {featured.map((model, index) => (
          <Link
            key={model.slug}
            to={`/models/${model.slug}`}
            data-cursor="view"
            className="group relative flex w-[82vw] sm:w-[420px] lg:w-[440px] shrink-0 snap-center flex-col overflow-hidden rounded-[24px] border border-black/10 bg-white transition-all duration-500 hover:border-accent-500/50 dark:border-white/10 dark:bg-steel/70 dark:hover:border-accent-400/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <ImageWithBlur
                image={model.heroImage}
                secondaryImage={model.gallery[1]}
                className="h-full w-full"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-5 font-heading text-xs text-silver-200">
                {String(index + 1).padStart(2, '0')} · {model.category}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-heading text-xl font-semibold text-[#0C0F14] dark:text-silver-50">
                    {model.name}
                  </h3>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-silver-500 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-400" />
                </div>
                <p className="mt-1 text-xs text-[#454E5E] dark:text-silver-400">
                  {model.bodyStyle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#454E5E] dark:text-silver-300">
                  {model.tagline}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-black/10 dark:border-white/10 pt-4 text-xs text-[#454E5E] dark:text-silver-400">
                <span>Availability: Please enquire</span>
                <span className="font-heading font-semibold text-accent-600 dark:text-accent-300">
                  View Model
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
