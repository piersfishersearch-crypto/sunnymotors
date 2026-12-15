import { BUSINESS } from '../data/business';
import { buildBreadcrumbSchema } from '../lib/schema';
import { Eyebrow } from '../components/ui/SectionHeading';
import { Seo } from '../components/ui/Seo';

export default function Privacy() {
  return (
    <>
      <Seo
        title="Privacy Policy | Sunny Motors Limited (Lekki)"
        description="Privacy notice template for Sunny Motors Limited (Lekki)."
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', item: '/' },
            { name: 'Privacy Policy', item: '/privacy' },
          ]),
        ]}
      />

      <section className="bg-obsidian py-16 sm:py-20 text-silver-50">
        <div className="mx-auto max-w-4xl px-4 sm:px-8 space-y-4">
          <Eyebrow className="text-accent-300">Legal Template</Eyebrow>
          <h1 className="font-display fluid-h1 font-semibold">Privacy Policy</h1>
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
              1. Enquiry Forms on This Website
            </h2>
            <p>
              This website currently runs client-side enquiry forms that help prepare a message for
              WhatsApp or direct telephone follow-up with {BUSINESS.name} ({BUSINESS.phoneDisplay}).
              Details typed into enquiry forms are not transmitted to an external server unless an
              endpoint is explicitly connected by the dealership owner.
            </p>

            <h2 className="font-heading text-xl font-semibold text-[#0C0F14] dark:text-silver-50">
              2. Third-Party Links & Maps
            </h2>
            <p>
              Pages on this site embed Google Maps for directions to {BUSINESS.address} and link to
              external websites including WhatsApp, Instagram, and the official Mercedes-Benz
              Nigeria portal. Those services operate under their own privacy policies.
            </p>

            <h2 className="font-heading text-xl font-semibold text-[#0C0F14] dark:text-silver-50">
              3. Contact for Privacy Questions
            </h2>
            <p>
              For questions regarding your information, please call {BUSINESS.phoneDisplay} during
              operating hours ({BUSINESS.hours.summary}) or visit {BUSINESS.address}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
