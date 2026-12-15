import { BUSINESS } from '../data/business';
import { buildBreadcrumbSchema } from '../lib/schema';
import { Eyebrow } from '../components/ui/SectionHeading';
import { Seo } from '../components/ui/Seo';
import { VisitBlock } from '../components/sections/VisitBlock';
import { Reveal } from '../components/ui/Reveal';

export default function Visit() {
  return (
    <>
      <Seo
        title="Visit Us in Lekki | Sunny Motors Limited (Lekki)"
        description={`Visit Sunny Motors Limited (Lekki) at ${BUSINESS.address}. Open Monday to Friday 09:00–17:00.`}
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', item: '/' },
            { name: 'Visit Us', item: '/visit' },
          ]),
        ]}
      />

      <section className="bg-obsidian py-16 sm:py-24 text-silver-50">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16 space-y-4">
          <Eyebrow className="text-accent-300">Showroom & Service Location</Eyebrow>
          <h1 className="font-display fluid-h1 font-semibold">Visit Us in Lekki Phase 1</h1>
          <p className="max-w-2xl text-base sm:text-lg text-silver-300">
            Located at {BUSINESS.address}. Call {BUSINESS.phoneDisplay} to confirm availability or
            service bays prior to arriving.
          </p>
        </div>
      </section>

      <VisitBlock />

      <section className="bg-[#E9EDF3] py-16 sm:py-20 dark:bg-graphite">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16">
          <Reveal className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-[24px] border border-black/10 bg-white p-7 dark:border-white/10 dark:bg-obsidian">
              <h2 className="font-heading text-lg font-semibold text-[#0C0F14] dark:text-silver-50">
                Before Setting Out
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#454E5E] dark:text-silver-300">
                Official dealer hours are Monday to Friday, 09:00 to 17:00. Because some public
                directories list varying hours, please call {BUSINESS.phoneDisplay} to confirm
                before visiting.
              </p>
            </div>

            <div className="rounded-[24px] border border-black/10 bg-white p-7 dark:border-white/10 dark:bg-obsidian">
              <h2 className="font-heading text-lg font-semibold text-[#0C0F14] dark:text-silver-50">
                Test Drive Visits
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#454E5E] dark:text-silver-300">
                Carry a valid driver’s licence and confirm your preferred model in advance so our
                Lekki showroom desk can prepare your appointment.
              </p>
            </div>

            <div className="rounded-[24px] border border-black/10 bg-white p-7 dark:border-white/10 dark:bg-obsidian">
              <h2 className="font-heading text-lg font-semibold text-[#0C0F14] dark:text-silver-50">
                Service Drop-Off
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#454E5E] dark:text-silver-300">
                Arrive during weekday operating hours and share any specific vehicle notes with our
                service advisor at check-in.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
