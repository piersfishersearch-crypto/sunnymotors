import { Phone } from 'lucide-react';
import { BUSINESS } from '../../data/business';
import { LINKS } from '../../data/links';
import { Button } from '../ui/Button';
import { MagneticButton } from '../ui/MagneticButton';
import { Reveal } from '../ui/Reveal';
import { Eyebrow } from '../ui/SectionHeading';

export function CTA() {
  return (
    <section className="relative overflow-hidden bg-obsidian py-24 lg:py-32 text-silver-50">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(127,176,255,0.16),transparent_65%)]"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-8">
        <Reveal className="space-y-6">
          <Eyebrow className="text-accent-300">Sunny Motors Limited (Lekki)</Eyebrow>
          <h2 className="font-display text-4xl sm:text-6xl font-semibold leading-[1.02] text-silver-50">
            Ready to arrange your visit or test drive?
          </h2>
          <p className="mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-silver-300">
            Speak directly with our Lekki showroom and service desk on {BUSINESS.phoneDisplay} Monday
            to Friday between 09:00 and 17:00, or send your enquiry online.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <MagneticButton>
              <Button as="link" to="/test-drive" variant="primary" showArrow>
                Book a Test Drive
              </Button>
            </MagneticButton>

            <Button as="a" href={BUSINESS.phoneHref} variant="secondary">
              <Phone className="h-4 w-4" />
              <span>Call {BUSINESS.phoneDisplay}</span>
            </Button>

            <Button
              as="a"
              href={LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              className="text-silver-200 hover:text-silver-50"
            >
              Message on WhatsApp
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
