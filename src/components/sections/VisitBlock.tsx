import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { BUSINESS } from '../../data/business';
import { LINKS } from '../../data/links';
import { useOpenNow } from '../../hooks/useOpenNow';
import { OpenNowBadge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { Eyebrow } from '../ui/SectionHeading';

const HOURS_ROWS = [
  { day: 'Monday', hours: BUSINESS.hours.weekdays },
  { day: 'Tuesday', hours: BUSINESS.hours.weekdays },
  { day: 'Wednesday', hours: BUSINESS.hours.weekdays },
  { day: 'Thursday', hours: BUSINESS.hours.weekdays },
  { day: 'Friday', hours: BUSINESS.hours.weekdays },
  { day: 'Saturday', hours: BUSINESS.hours.saturday },
  { day: 'Sunday', hours: BUSINESS.hours.sunday },
];

export function VisitBlock() {
  const status = useOpenNow();

  return (
    <section className="bg-[#F4F6F9] py-24 lg:py-32 dark:bg-obsidian">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:items-stretch lg:px-16">
        <Reveal className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <Eyebrow>Visit Lekki Phase 1</Eyebrow>
            <h2 className="section-title text-[#0C0F14] dark:text-silver-50">
              Find us in Lekki.
            </h2>
            <p className="flex items-start gap-2.5 text-base text-[#454E5E] dark:text-silver-300">
              <MapPin className="h-5 w-5 shrink-0 text-accent-500 dark:text-accent-400 mt-0.5" />
              <span>{BUSINESS.address}</span>
            </p>
          </div>

          <div className="rounded-2xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-graphite">
            <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-3 mb-3">
              <span className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-[#454E5E] dark:text-silver-400">
                Dealership Hours
              </span>
              <OpenNowBadge />
            </div>

            <dl className="space-y-2 text-sm">
              {HOURS_ROWS.map((row) => {
                const isToday = row.day === status.dayName;
                return (
                  <div
                    key={row.day}
                    className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 ${
                      isToday
                        ? 'bg-accent-500/10 font-semibold text-[#0C0F14] dark:text-silver-50'
                        : 'text-[#454E5E] dark:text-silver-300'
                    }`}
                  >
                    <dt>{row.day}</dt>
                    <dd className="tabular-nums">{row.hours}</dd>
                  </div>
                );
              })}
            </dl>
            <p className="mt-4 text-xs text-[#454E5E] dark:text-silver-400">
              {BUSINESS.hours.visitNote}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              as="a"
              href={LINKS.googleMapsDirections}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
            >
              <span>Get Directions</span>
              <ExternalLink className="h-4 w-4" />
            </Button>
            <Button as="a" href={BUSINESS.phoneHref} variant="secondary">
              <Phone className="h-4 w-4" />
              <span>{BUSINESS.phoneDisplay}</span>
            </Button>
          </div>
        </Reveal>

        <Reveal variant="clip" className="lg:col-span-7">
          <div className="h-full min-h-[380px] overflow-hidden rounded-[24px] border border-black/10 bg-steel dark:border-white/10">
            <iframe
              title="Sunny Motors Limited Lekki Map"
              src={LINKS.googleMapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[380px] w-full border-0 grayscale-[20%] contrast-[1.05]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
