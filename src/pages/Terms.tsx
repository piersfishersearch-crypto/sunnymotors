import { BUSINESS } from '../data/business';
import { buildBreadcrumbSchema } from '../lib/schema';
import { Eyebrow } from '../components/ui/SectionHeading';
import { Seo } from '../components/ui/Seo';

export default function Terms() {
  return (
    <>
      <Seo
        title="Terms of Use | Sunny Motors Limited (Lekki)"
        description="Terms of use template for Sunny Motors Limited (Lekki)."
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', item: '/' },
            { name: 'Terms of Use', item: '/terms' },
          ]),
        ]}
      />

      <section className="bg-obsidian py-16 sm:py-20 text-silver-50">
        <div className="mx-auto max-w-4xl px-4 sm:px-8 space-y-4">
          <Eyebrow className="text-accent-300">Legal Template</Eyebrow>
          <h1 className="font-display fluid-h1 font-semibold">Terms of Use</h1>
          <p className="text-sm text-amber-300">
            Notice: This page is a general template provided for dealership review and should be
            finalised by the owner or legal counsel of {BUSINESS.name}.
          </p>
        </div>
      </section>

      <section className="bg-[#F4F6F9] py-16 dark:bg-obsidian">
        <div className="mx-auto max-w-4xl px-4 sm:px-8 space-y-6 text-sm sm:text-base leading-relaxed text-[#454E5E] dark:text-silver-300">
          <div className="rounded-[24px] border border-black/10 bg-white p-8 space-y-5 dark:border-white/10 dark:bg-graphite">
            <h2 className="font-heading text-xl font-semibold text-[#0C0F14] dark:text-silver-50">
              1. Dealership Information
            </h2>
            <p>
              This website presents information for {BUSINESS.name}, an authorized Mercedes-Benz
              dealership located at {BUSINESS.address}. It operates independently as the
              dealership’s website and is not an official Mercedes-Benz corporate website.
            </p>

            <h2 className="font-heading text-xl font-semibold text-[#0C0F14] dark:text-silver-50">
              2. Availability & Specifications
            </h2>
            <p>
              Model names, descriptions, and imagery shown on this website are for general
              introduction only. Vehicle availability, specifications, pricing, warranty terms, and
              financing or trade-in arrangements must be confirmed directly with the dealership on{' '}
              {BUSINESS.phoneDisplay} or through official Mercedes-Benz Nigeria documentation.
            </p>

            <h2 className="font-heading text-xl font-semibold text-[#0C0F14] dark:text-silver-50">
              3. Opening Hours Confirmation
            </h2>
            <p>
              Operating hours are listed per the official Mercedes-Benz Nigeria dealer page (
              {BUSINESS.hours.summary}). {BUSINESS.hours.visitNote}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
