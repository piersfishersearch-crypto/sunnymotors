import { BUSINESS } from '../data/business';
import { buildAutoDealerSchema } from '../lib/schema';
import { Seo } from '../components/ui/Seo';
import { Hero } from '../components/sections/Hero';
import { InfoBar } from '../components/sections/InfoBar';
import { FeaturedHorizontal } from '../components/sections/FeaturedHorizontal';
import { ServicesTeaser } from '../components/sections/ServicesTeaser';
import { ShowroomTeaser } from '../components/sections/ShowroomTeaser';
import { NetworkStrip } from '../components/sections/NetworkStrip';
import { RatingBlock } from '../components/sections/RatingBlock';
import { VisitBlock } from '../components/sections/VisitBlock';
import { CTA } from '../components/sections/CTA';
import { Reveal } from '../components/ui/Reveal';
import { Eyebrow } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';

export default function Home() {
  return (
    <>
      <Seo
        title="Sunny Motors Limited (Lekki) — Authorized Mercedes-Benz Dealer"
        description="Authorized Mercedes-Benz dealership in Lekki Phase 1, Lagos. Sales and after-sales service for passenger cars and vans."
        schemas={[buildAutoDealerSchema()]}
      />

      <Hero />
      <InfoBar />

      {/* Brand intro */}
      <section className="bg-white py-20 lg:py-28 dark:bg-graphite">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-16">
          <Reveal className="lg:col-span-6 space-y-4">
            <Eyebrow>Lekki Phase 1 Dealership</Eyebrow>
            <h2 className="section-title text-[#0C0F14] dark:text-silver-50">
              Authorized passenger cars, vans, and genuine after-sales care.
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 space-y-6">
            <p className="text-base sm:text-lg leading-relaxed text-[#454E5E] dark:text-silver-300">
              {BUSINESS.name} is an accredited Mercedes-Benz dealership in Lagos under{' '}
              {BUSINESS.weststar.name}, the authorized general distributor in Nigeria. Whether
              exploring a saloon, SUV, executive van, or scheduling workshop care, our Lekki team
              guides you from initial enquiry to ongoing ownership.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button as="link" to="/about" variant="secondary" showArrow>
                About Sunny Motors
              </Button>
              <Button as="link" to="/vans" variant="ghost">
                Explore Vans & Minibuses
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <FeaturedHorizontal />
      <ServicesTeaser />
      <ShowroomTeaser />
      <NetworkStrip />
      <RatingBlock />
      <VisitBlock />
      <CTA />
    </>
  );
}
