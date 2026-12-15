import { useSearchParams } from 'react-router-dom';
import { Phone, MapPin } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { buildBreadcrumbSchema } from '../lib/schema';
import { TestDriveForm } from '../components/forms/TestDriveForm';
import { Eyebrow } from '../components/ui/SectionHeading';
import { Seo } from '../components/ui/Seo';

export default function TestDrive() {
  const [searchParams] = useSearchParams();
  const defaultModel = searchParams.get('model') || undefined;

  return (
    <>
      <Seo
        title="Book a Test Drive | Sunny Motors Limited (Lekki)"
        description="Schedule a weekday Mercedes-Benz test drive at Sunny Motors Limited, 4 Otunba Adedoyin Ogungbe Cres, Lekki Phase One, Lagos."
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', item: '/' },
            { name: 'Book a Test Drive', item: '/test-drive' },
          ]),
        ]}
      />

      <section className="bg-obsidian py-16 sm:py-24 text-silver-50">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16 space-y-4">
          <Eyebrow className="text-accent-300">Lekki Showroom Experience</Eyebrow>
          <h1 className="font-display fluid-h1 font-semibold">Book a Test Drive</h1>
          <p className="max-w-2xl text-base sm:text-lg text-silver-300">
            Choose your preferred model and a Monday to Friday time between 09:00 and 17:00. Our
            team will confirm availability prior to your arrival.
          </p>
        </div>
      </section>

      <section className="bg-[#F4F6F9] py-16 sm:py-24 dark:bg-obsidian">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:px-16">
          <div className="lg:col-span-8">
            <TestDriveForm defaultModel={defaultModel} />
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-[24px] border border-black/10 bg-white p-8 space-y-5 dark:border-white/10 dark:bg-graphite">
              <h2 className="font-heading text-lg font-semibold text-[#0C0F14] dark:text-silver-50">
                Before You Visit
              </h2>
              <ul className="space-y-3 text-sm text-[#454E5E] dark:text-silver-300 leading-relaxed">
                <li>· Test drives are scheduled Monday to Friday, 09:00 to 17:00.</li>
                <li>· Please bring a valid driver’s licence on the day of your appointment.</li>
                <li>· {BUSINESS.hours.visitNote}</li>
              </ul>
              <div className="border-t border-black/10 dark:border-white/10 pt-4 space-y-2 text-sm">
                <p className="flex items-start gap-2.5 text-[#454E5E] dark:text-silver-300">
                  <MapPin className="h-4 w-4 shrink-0 text-accent-500 mt-1" />
                  <span>{BUSINESS.address}</span>
                </p>
                <p className="flex items-center gap-2.5 tabular-nums text-[#0C0F14] dark:text-silver-100">
                  <Phone className="h-4 w-4 shrink-0 text-accent-500" />
                  <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a>
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
