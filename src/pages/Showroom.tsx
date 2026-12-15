import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCoverflow, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import { LINKS } from '../data/links';
import { MODELS } from '../data/models';
import { IMAGES } from '../data/images';
import { buildBreadcrumbSchema } from '../lib/schema';
import { Button } from '../components/ui/Button';
import { ImageWithBlur } from '../components/ui/ImageWithBlur';
import { Eyebrow } from '../components/ui/SectionHeading';
import { Seo } from '../components/ui/Seo';
import { MagneticButton } from '../components/ui/MagneticButton';

export default function Showroom() {
  const stageModels = MODELS.slice(0, 7);

  return (
    <>
      <Seo
        title="Virtual Showroom | Sunny Motors Limited (Lekki)"
        description="Preview the Sunny Motors Limited (Lekki) showroom stage and open the official Mercedes-Benz Nigeria virtual showroom."
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', item: '/' },
            { name: 'Virtual Showroom', item: '/showroom' },
          ]),
        ]}
      />

      {/* Dark stage */}
      <section className="relative overflow-hidden bg-obsidian py-20 lg:py-28 text-silver-50">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-accent-500/15 blur-[150px]"
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16">
          <div className="mx-auto max-w-3xl text-center space-y-5">
            <Eyebrow className="text-accent-300">Digital Showroom Stage</Eyebrow>
            <h1 className="font-display fluid-h1 font-semibold">Virtual Showroom</h1>
            <p className="text-base sm:text-lg text-silver-300">
              Sunny Motors Limited (Lekki) offers an official virtual showroom experience hosted on
              Mercedes-Benz Nigeria. Explore our curated in-site stage below or launch the official
              virtual showroom directly.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
              <MagneticButton>
                <Button
                  as="a"
                  href={LINKS.virtualShowroom}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                >
                  <span>Open the Official Virtual Showroom</span>
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </MagneticButton>
              <Button as="link" to="/test-drive" variant="secondary" showArrow>
                Book an In-Person Visit
              </Button>
            </div>
          </div>

          {/* Floating stage car */}
          <div className="relative mx-auto mt-14 max-w-4xl">
            <div className="animate-float-slow overflow-hidden rounded-[24px] border border-white/10 shadow-deep-lift">
              <ImageWithBlur image={IMAGES.showroomHero} priority className="aspect-[16/9] w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Auto-rotating Coverflow Carousel */}
      <section className="bg-graphite py-20 lg:py-28 text-silver-50" data-cursor="drag">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <Eyebrow className="text-accent-300">Interactive Stage</Eyebrow>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold">
                Explore the Lineup
              </h2>
            </div>
            <p className="text-sm text-silver-400">Drag or tap a slide to inspect model details.</p>
          </div>

          <Swiper
            modules={[Autoplay, EffectCoverflow, Pagination]}
            effect="coverflow"
            grabCursor
            centeredSlides
            slidesPerView={1.2}
            breakpoints={{
              768: { slidesPerView: 2 },
              1200: { slidesPerView: 2.5 },
            }}
            coverflowEffect={{
              rotate: 16,
              stretch: 0,
              depth: 120,
              modifier: 1,
              slideShadows: false,
            }}
            autoplay={{ delay: 4500, pauseOnMouseEnter: true, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            className="pb-12"
          >
            {stageModels.map((model) => (
              <SwiperSlide key={model.slug}>
                <Link
                  to={`/models/${model.slug}`}
                  className="block overflow-hidden rounded-[24px] border border-white/15 bg-obsidian"
                >
                  <div className="aspect-[16/10] w-full">
                    <ImageWithBlur image={model.heroImage} className="h-full w-full" />
                  </div>
                  <div className="p-6">
                    <p className="text-xs text-accent-300">{model.category}</p>
                    <h3 className="mt-1 font-heading text-xl font-semibold text-silver-50">
                      {model.name}
                    </h3>
                    <p className="mt-1 text-sm text-silver-300">{model.tagline}</p>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </>
  );
}
