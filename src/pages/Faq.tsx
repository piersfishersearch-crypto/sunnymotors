import { FAQ_ITEMS } from '../data/faq';
import { BUSINESS } from '../data/business';
import { buildBreadcrumbSchema, buildFaqSchema } from '../lib/schema';
import { Accordion } from '../components/ui/Accordion';
import { Button } from '../components/ui/Button';
import { Eyebrow } from '../components/ui/SectionHeading';
import { Seo } from '../components/ui/Seo';

export default function Faq() {
  return (
    <>
      <Seo
        title="Frequently Asked Questions | Sunny Motors Limited (Lekki)"
        description="Answers to common questions about test drives, opening hours, genuine spare parts, service bookings, and contacting Sunny Motors Limited (Lekki)."
        schemas={[
          buildFaqSchema(FAQ_ITEMS),
          buildBreadcrumbSchema([
            { name: 'Home', item: '/' },
            { name: 'FAQ', item: '/faq' },
          ]),
        ]}
      />

      <section className="bg-obsidian py-16 sm:py-24 text-silver-50">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16 space-y-4">
          <Eyebrow className="text-accent-300">Help & Information</Eyebrow>
          <h1 className="font-display fluid-h1 font-semibold">Frequently Asked Questions</h1>
          <p className="max-w-2xl text-base sm:text-lg text-silver-300">
            Clear answers about visiting our Lekki Phase 1 dealership, booking appointments, and
            verifying specifications or availability.
          </p>
        </div>
      </section>

      <section className="bg-[#F4F6F9] py-16 sm:py-24 dark:bg-obsidian">
        <div className="mx-auto max-w-4xl px-4 sm:px-8 space-y-12">
          <Accordion items={FAQ_ITEMS} />

          <div className="rounded-[24px] border border-black/10 bg-white p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 dark:border-white/10 dark:bg-graphite">
            <div>
              <h2 className="font-heading text-lg font-semibold text-[#0C0F14] dark:text-silver-50">
                Still have a question?
              </h2>
              <p className="text-sm text-[#454E5E] dark:text-silver-300">
                Speak directly with our Lekki showroom and service desk on {BUSINESS.phoneDisplay}.
              </p>
            </div>
            <Button as="link" to="/contact" variant="primary" showArrow>
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
