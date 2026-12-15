import { ExternalLink, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { LINKS } from '../data/links';
import { buildAutoDealerSchema, buildBreadcrumbSchema } from '../lib/schema';
import { ContactForm } from '../components/forms/ContactForm';
import { Button } from '../components/ui/Button';
import { Eyebrow } from '../components/ui/SectionHeading';
import { Seo } from '../components/ui/Seo';
import { OpenNowBadge } from '../components/ui/Badge';

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact Sunny Motors Limited (Lekki) | Sales & Service"
        description="Call 08084660259, message on WhatsApp, or visit Sunny Motors Limited (Lekki) at 4 Otunba Adedoyin Ogungbe Cres, Lekki Phase One, Lagos."
        schemas={[
          buildAutoDealerSchema(),
          buildBreadcrumbSchema([
            { name: 'Home', item: '/' },
            { name: 'Contact', item: '/contact' },
          ]),
        ]}
      />

      <section className="bg-obsidian py-16 sm:py-24 text-silver-50">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16 space-y-4">
          <Eyebrow className="text-accent-300">Lekki Showroom & Service Desk</Eyebrow>
          <h1 className="font-display fluid-h1 font-semibold">Contact Us</h1>
          <p className="max-w-2xl text-base sm:text-lg text-silver-300">
            Reach our sales and service team directly by phone, WhatsApp, or the enquiry form below.
          </p>
        </div>
      </section>

      <section className="bg-[#F4F6F9] py-16 sm:py-24 dark:bg-obsidian">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:px-16">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-[24px] border border-black/10 bg-white p-8 space-y-6 dark:border-white/10 dark:bg-graphite">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-heading text-xl font-semibold text-[#0C0F14] dark:text-silver-50">
                  Direct Contact
                </h2>
                <OpenNowBadge compact />
              </div>

              <div className="space-y-4 text-sm text-[#454E5E] dark:text-silver-300">
                <p className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 shrink-0 text-accent-500 mt-1" />
                  <span>{BUSINESS.address}</span>
                </p>
                <p className="flex items-center gap-3 tabular-nums">
                  <Phone className="h-4 w-4 shrink-0 text-accent-500" />
                  <span>
                    Sales & Service:{' '}
                    <a href={BUSINESS.phoneHref} className="font-semibold text-[#0C0F14] dark:text-silver-100 hover:underline">
                      {BUSINESS.phoneDisplay}
                    </a>
                  </span>
                </p>
                <p className="text-xs leading-relaxed">
                  Official dealer hours: {BUSINESS.hours.summary}. Saturday and Sunday closed.{' '}
                  <strong className="font-semibold text-[#0C0F14] dark:text-silver-200">
                    {BUSINESS.hours.visitNote}
                  </strong>
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button as="a" href={BUSINESS.phoneHref} variant="primary">
                  <Phone className="h-4 w-4" />
                  <span>Call {BUSINESS.phoneDisplay}</span>
                </Button>
                <Button
                  as="a"
                  href={LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </Button>
                <Button
                  as="a"
                  href={LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                >
                  <Instagram className="h-4 w-4" />
                  <span>{BUSINESS.instagramHandle}</span>
                </Button>
              </div>

              <div className="border-t border-black/10 dark:border-white/10 pt-5">
                <a
                  href={LINKS.googleMapsDirections}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-heading text-xs font-semibold text-accent-600 hover:underline dark:text-accent-300"
                >
                  <span>Open Google Maps Directions</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Older listings note — ONLY shown here on the Contact page */}
            <div className="rounded-2xl border border-black/10 bg-white/80 p-6 text-xs leading-relaxed text-[#454E5E] dark:border-white/10 dark:bg-graphite/80 dark:text-silver-400">
              <p className="font-heading font-semibold text-[#0C0F14] dark:text-silver-200 mb-2">
                Other offices (from older listings, please confirm by phone)
              </p>
              <ul className="space-y-2">
                {BUSINESS.olderDirectoryOffices.map((office) => (
                  <li key={office.label}>
                    <span className="font-medium text-[#0C0F14] dark:text-silver-300">
                      {office.label}:
                    </span>{' '}
                    {office.address}
                    {office.phones.length > 0 && ` (Phones: ${office.phones.join(', ')})`}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
