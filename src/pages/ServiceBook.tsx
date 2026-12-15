import { Clock, MapPin, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { buildBreadcrumbSchema } from '../lib/schema';
import { ServiceForm } from '../components/forms/ServiceForm';
import { Eyebrow } from '../components/ui/SectionHeading';
import { Seo } from '../components/ui/Seo';
import { OpenNowBadge } from '../components/ui/Badge';

export default function ServiceBook() {
  return (
    <>
      <Seo
        title="Book a Service | Sunny Motors Limited (Lekki)"
        description="Schedule your Mercedes-Benz maintenance or workshop inspection at Sunny Motors Limited, Lekki Phase 1, Lagos."
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', item: '/' },
            { name: 'Services', item: '/services' },
            { name: 'Book a Service', item: '/services/book' },
          ]),
        ]}
      />

      <section className="bg-obsidian py-16 sm:py-24 text-silver-50">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16 space-y-4">
          <Eyebrow className="text-accent-300">Service Desk</Eyebrow>
          <h1 className="font-display fluid-h1 font-semibold">Book a Service</h1>
          <p className="max-w-2xl text-base sm:text-lg text-silver-300">
            Request a Monday to Friday service slot between 09:00 and 17:00 at our Lekki Phase 1
            facility.
          </p>
        </div>
      </section>

      <section className="bg-[#F4F6F9] py-16 sm:py-24 dark:bg-obsidian">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:px-16">
          <div className="lg:col-span-8">
            <ServiceForm />
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-[24px] border border-black/10 bg-white p-8 space-y-5 dark:border-white/10 dark:bg-graphite">
              <div className="flex items-center justify-between">
                <h2 className="font-heading text-lg font-semibold text-[#0C0F14] dark:text-silver-50">
                  Service Desk Details
                </h2>
                <OpenNowBadge compact />
              </div>
              <div className="space-y-4 text-sm text-[#454E5E] dark:text-silver-300">
                <p className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-accent-500 mt-1" />
                  <span>{BUSINESS.address}</span>
                </p>
                <p className="flex items-center gap-2.5 tabular-nums">
                  <Phone className="h-4 w-4 shrink-0 text-accent-500" />
                  <a href={BUSINESS.phoneHref} className="font-semibold hover:text-accent-500">
                    {BUSINESS.phoneDisplay}
                  </a>
                </p>
                <p className="flex items-start gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-accent-500 mt-1" />
                  <span>{BUSINESS.hours.summary}. Saturday & Sunday closed.</span>
                </p>
              </div>
              <p className="text-xs text-[#454E5E] dark:text-silver-400">
                {BUSINESS.hours.visitNote}
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
