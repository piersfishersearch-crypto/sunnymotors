import { ExternalLink } from 'lucide-react';
import { IMAGES } from '../../data/images';
import { LINKS } from '../../data/links';
import { Button } from '../ui/Button';
import { Eyebrow } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';
import { ImageWithBlur } from '../ui/ImageWithBlur';

export function ShowroomTeaser() {
  return (
    <section className="relative overflow-hidden bg-obsidian py-24 lg:py-32 text-silver-50">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-accent-500/15 blur-[140px] animate-aurora"
      />

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-stretch gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:px-16">
        <Reveal className="flex flex-col justify-center space-y-6 lg:col-span-5">
          <Eyebrow className="text-accent-300">Virtual Showroom</Eyebrow>
          <h2 className="section-title text-silver-50">
            Step inside the digital showroom before you arrive.
          </h2>
          <p className="text-base leading-relaxed text-silver-300">
            Explore vehicle categories on our in-site gallery stage, or launch the official
            Mercedes-Benz Nigeria virtual showroom hosted for Sunny Motors Limited (Lekki).
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button
              as="a"
              href={LINKS.virtualShowroom}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
            >
              <span>Open Official Virtual Showroom</span>
              <ExternalLink className="h-4 w-4" />
            </Button>
            <Button as="link" to="/showroom" variant="secondary" showArrow>
              Preview Stage
            </Button>
          </div>
        </Reveal>

        <Reveal variant="clip" className="lg:col-span-7">
          <div className="relative h-full min-h-[320px] overflow-hidden rounded-[24px] border border-white/10">
            <ImageWithBlur
              image={IMAGES.showroomHero}
              className="h-full w-full"
              imgClassName="lg:h-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-center justify-between gap-4">
              <p className="font-heading text-sm text-silver-100">
                Lekki Phase 1 Showroom & Service Facility
              </p>
              <span className="text-xs text-accent-300">Official Virtual Experience</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
