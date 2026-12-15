import { Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { buildBreadcrumbSchema } from '../lib/schema';
import { TradeInForm } from '../components/forms/TradeInForm';
import { Button } from '../components/ui/Button';
import { Eyebrow } from '../components/ui/SectionHeading';
import { Seo } from '../components/ui/Seo';

export default function TradeIn() {
  return (
    <>
      <Seo
        title="Trade-In Enquiry | Sunny Motors Limited (Lekki)"
        description="Submit a vehicle trade-in enquiry with Sunny Motors Limited (Lekki) in Lagos."
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', item: '/' },
            { name: 'Trade-In Enquiry', item: '/trade-in' },
          ]),
        ]}
      />

      <section className="bg-obsidian py-16 sm:py-24 text-silver-50">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16 space-y-4">
          <Eyebrow className="text-accent-300">Vehicle Exchange</Eyebrow>
          <h1 className="font-display fluid-h1 font-semibold">Trade-In Enquiry</h1>
          <p className="max-w-2xl text-base sm:text-lg text-silver-300">
            Considering transitioning from your current vehicle? Share your current model details
            and preferred Mercedes-Benz below so our Lekki team can advise on inspection steps.
          </p>
        </div>
      </section>

      <section className="bg-[#F4F6F9] py-16 sm:py-24 dark:bg-obsidian">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:px-16">
          <div className="lg:col-span-8">
            <TradeInForm />
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-[24px] border border-black/10 bg-white p-8 space-y-5 dark:border-white/10 dark:bg-graphite">
              <h2 className="font-heading text-lg font-semibold text-[#0C0F14] dark:text-silver-50">
                Appraisal Note
              </h2>
              <p className="text-sm leading-relaxed text-[#454E5E] dark:text-silver-300">
                Please contact the dealership to confirm trade-in eligibility, inspection
                scheduling, and required vehicle documents.
              </p>
              <Button as="a" href={BUSINESS.phoneHref} variant="secondary" className="w-full">
                <Phone className="h-4 w-4" />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </Button>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
