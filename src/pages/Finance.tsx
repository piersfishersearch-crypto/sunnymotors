import { Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { buildBreadcrumbSchema } from '../lib/schema';
import { FinanceForm } from '../components/forms/FinanceForm';
import { Button } from '../components/ui/Button';
import { Eyebrow } from '../components/ui/SectionHeading';
import { Seo } from '../components/ui/Seo';

export default function Finance() {
  return (
    <>
      <Seo
        title="Finance & Payment Enquiry | Sunny Motors Limited (Lekki)"
        description="Enquire with Sunny Motors Limited (Lekki) regarding vehicle purchase and payment options for Mercedes-Benz passenger cars and vans."
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', item: '/' },
            { name: 'Finance Enquiry', item: '/finance' },
          ]),
        ]}
      />

      <section className="bg-obsidian py-16 sm:py-24 text-silver-50">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16 space-y-4">
          <Eyebrow className="text-accent-300">Sales Desk</Eyebrow>
          <h1 className="font-display fluid-h1 font-semibold">Finance & Payment Enquiry</h1>
          <p className="max-w-2xl text-base sm:text-lg text-silver-300">
            Payment structures, documentation requirements, and corporate fleet arrangements are
            confirmed directly by the dealership. Submit an enquiry below or speak with sales on{' '}
            {BUSINESS.phoneDisplay}.
          </p>
        </div>
      </section>

      <section className="bg-[#F4F6F9] py-16 sm:py-24 dark:bg-obsidian">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:px-16">
          <div className="lg:col-span-8">
            <FinanceForm />
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-[24px] border border-black/10 bg-white p-8 space-y-5 dark:border-white/10 dark:bg-graphite">
              <h2 className="font-heading text-lg font-semibold text-[#0C0F14] dark:text-silver-50">
                Please Confirm With Sales
              </h2>
              <p className="text-sm leading-relaxed text-[#454E5E] dark:text-silver-300">
                This website does not publish financing rates, deposit schedules, or credit offers.
                Our Lekki sales advisors provide current documentation details directly upon
                enquiry.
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
