import { useRef } from 'react';
import { ChevronDown, ExternalLink, Phone } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { BUSINESS } from '../../data/business';
import { IMAGES } from '../../data/images';
import { LINKS } from '../../data/links';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Button } from '../ui/Button';
import { Eyebrow } from '../ui/SectionHeading';
import { MagneticButton } from '../ui/MagneticButton';
import { SplitText } from '../ui/SplitText';

export function Hero() {
  const containerRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  return (
    <section
      ref={containerRef}
      className="relative -mt-16 lg:-mt-[72px] min-h-[88vh] lg:min-h-[96vh] overflow-hidden bg-obsidian text-silver-50 flex flex-col justify-between pt-28 pb-10 sm:pt-36 sm:pb-12"
    >
      {/* Background studio photograph with parallax */}
      <motion.div
        style={reducedMotion ? undefined : { y: imageY, scale: imageScale }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src={IMAGES.heroMain.url}
          alt={IMAGES.heroMain.alt}
          width={IMAGES.heroMain.width}
          height={IMAGES.heroMain.height}
          fetchPriority="high"
          decoding="async"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/60" />
      </motion.div>

      {/* Subtle ambient glow behind focal point */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-accent-500/10 blur-[120px]"
      />

      <motion.div
        style={reducedMotion ? undefined : { y: textY }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-16 my-auto"
      >
        <div className="max-w-2xl space-y-6">
          <Eyebrow className="text-accent-300">
            AUTHORIZED MERCEDES-BENZ DEALER, LEKKI
          </Eyebrow>

          <SplitText
            as="h1"
            immediate
            text="Drive the Star in Lekki."
            className="font-display fluid-display font-semibold text-silver-50"
          />

          <p className="max-w-xl text-base sm:text-lg leading-relaxed text-silver-200">
            Mercedes-Benz passenger cars and vans, sales and service, at 4 Otunba Adedoyin Ogungbe
            Crescent, Lekki Phase 1.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <MagneticButton>
              <Button as="link" to="/test-drive" variant="primary" showArrow>
                Book a Test Drive
              </Button>
            </MagneticButton>

            <Button as="a" href={BUSINESS.phoneHref} variant="secondary">
              <Phone className="h-4 w-4" />
              <span>Call Sales</span>
            </Button>

            <Button
              as="a"
              href={LINKS.virtualShowroom}
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              className="text-silver-200 hover:text-silver-50 ml-1"
            >
              <span>Open Virtual Showroom</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Bottom studio scroll cue */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-16 flex items-end justify-between gap-4">
        <div className="hidden sm:block text-xs text-silver-400">
          <p className="font-heading text-silver-200">Accredited under {BUSINESS.weststar.name}</p>
          <p>{BUSINESS.hours.summary}</p>
        </div>

        <a
          href="#home-info"
          className="mx-auto sm:mx-0 sm:absolute sm:left-1/2 sm:-translate-x-1/2 sm:bottom-0 inline-flex flex-col items-center gap-1.5 text-[11px] font-heading tracking-[0.26em] uppercase text-silver-300 hover:text-silver-50 transition-colors"
        >
          <span>Scroll Down</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
