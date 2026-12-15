import { Link } from 'react-router-dom';
import { Phone, MessageCircle, ArrowUpRight } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { LINKS } from '../data/links';
import { MODELS } from '../data/models';
import { buildBreadcrumbSchema } from '../lib/schema';
import { Button } from '../components/ui/Button';
import { ImageWithBlur } from '../components/ui/ImageWithBlur';
import { Reveal } from '../components/ui/Reveal';
import { Eyebrow } from '../components/ui/SectionHeading';
import { Seo } from '../components/ui/Seo';
import { TiltCard } from '../components/ui/TiltCard';

export default function Vans() {
  const vans = MODELS.filter((m) => m.category === 'Vans');

  return (
    <>
      <Seo
        title="Mercedes-Benz Vans & Minibuses | Sunny Motors Lekki"
        description="Explore Mercedes-Benz V-Class and Sprinter vans and minibuses for corporate, shuttle, and executive transport at Sunny Motors Limited (Lekki)."
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', item: '/' },
            { name: 'Vans & Minibuses', item: '/vans' },
          ]),
        ]}
      />

      <section className="bg-obsidian py-20 lg:py-28 text-silver-50">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16 space-y-5">
          <Eyebrow className="text-accent-300">Passenger & Commercial Vans</Eyebrow>
          <h1 className="font-display fluid-h1 font-semibold max-w-3xl">
            Mercedes-Benz Vans & Minibuses in Lagos
          </h1>
          <p className="max-w-2xl text-base sm:text-lg text-silver-300 leading-relaxed">
            Sunny Motors Limited (Lekki) represents Mercedes-Benz passenger cars and vans, backed by{' '}
            {BUSINESS.weststar.name} for vans and minibuses sales, after-sales support, and genuine
            spare parts supply.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button as="link" to="/contact" variant="primary" showArrow>
              Request Fleet Information
            </Button>
            <Button as="a" href={BUSINESS.phoneHref} variant="secondary">
              <Phone className="h-4 w-4" />
              <span>Call {BUSINESS.phoneDisplay}</span>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-[#F4F6F9] py-20 dark:bg-graphite">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16 space-y-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {vans.map((van) => (
              <Reveal key={van.slug}>
                <Link to={`/models/${van.slug}`} className="block h-full">
                  <TiltCard className="h-full flex flex-col">
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <ImageWithBlur
                        image={van.heroImage}
                        secondaryImage={van.gallery[1]}
                        className="h-full w-full"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-8 space-y-5">
                      <div>
                        <p className="text-xs text-accent-600 dark:text-accent-300">
                          {van.bodyStyle}
                        </p>
                        <div className="mt-2 flex items-center justify-between">
                          <h2 className="font-heading text-2xl font-semibold text-[#0C0F14] dark:text-silver-50">
                            {van.name}
                          </h2>
                          <ArrowUpRight className="h-5 w-5 text-silver-500" />
                        </div>
                        <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#454E5E] dark:text-silver-300">
                          {van.summary}
                        </p>
                      </div>

                      <ul className="space-y-2 border-t border-black/10 dark:border-white/10 pt-4 text-sm text-[#454E5E] dark:text-silver-300">
                        {van.highlights.map((h) => (
                          <li key={h}>· {h}</li>
                        ))}
                      </ul>
                    </div>
                  </TiltCard>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="rounded-[24px] border border-black/10 bg-white p-8 sm:p-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between dark:border-white/10 dark:bg-obsidian">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-heading text-xl font-semibold text-[#0C0F14] dark:text-silver-50">
                Need commercial or executive van availability?
              </h2>
              <p className="text-sm text-[#454E5E] dark:text-silver-300">
                Contact our Lekki showroom directly to confirm seating layouts, delivery schedules,
                and fleet service support.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button as="a" href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer" variant="primary">
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Sales</span>
              </Button>
              <Button as="link" to="/services/book" variant="secondary">
                Book Van Service
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
