import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, ExternalLink, MessageCircle, Phone } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Thumbs } from 'swiper/modules';
import type { Swiper as SwiperClass } from 'swiper';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/thumbs';
import { BUSINESS } from '../data/business';
import { LINKS } from '../data/links';
import { MODELS } from '../data/models';
import { buildBreadcrumbSchema } from '../lib/schema';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { Button } from '../components/ui/Button';
import { ImageWithBlur } from '../components/ui/ImageWithBlur';
import { Eyebrow } from '../components/ui/SectionHeading';
import { Seo } from '../components/ui/Seo';
import { SpotlightCard } from '../components/ui/SpotlightCard';

export default function ModelDetail() {
  const { slug } = useParams<{ slug: string }>();
  const model = MODELS.find((m) => m.slug === slug);
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperClass | null>(null);

  if (!model) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-28 text-center space-y-5">
        <h1 className="font-display text-4xl font-semibold">Model Not Found</h1>
        <p className="text-[#454E5E] dark:text-silver-300">
          The model you requested could not be found in our directory.
        </p>
        <Button as="link" to="/models" variant="primary">
          Return to Models
        </Button>
      </section>
    );
  }

  const whatsAppHref = buildWhatsAppUrl(
    { Model: model.name, Category: model.category },
    'Hello Sunny Motors Lekki, I would like to enquire about availability'
  );

  return (
    <>
      <Seo
        title={`${model.name} | Sunny Motors Limited (Lekki)`}
        description={`${model.name} (${model.bodyStyle}) at Sunny Motors Limited, Lekki Phase 1. ${model.tagline}`}
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', item: '/' },
            { name: 'Models', item: '/models' },
            { name: model.name, item: `/models/${model.slug}` },
          ]),
        ]}
      />

      {/* Cinematic model hero */}
      <section className="relative overflow-hidden bg-obsidian py-16 sm:py-24 text-silver-50">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16">
          <Link
            to="/models"
            className="mb-8 inline-flex items-center gap-2 font-heading text-xs uppercase tracking-[0.16em] text-silver-300 hover:text-accent-300"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Models</span>
          </Link>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 space-y-5">
              <Eyebrow className="text-accent-300">
                {`${model.category} · ${model.bodyStyle}`}
              </Eyebrow>
              <h1 className="font-display fluid-h1 font-semibold">{model.name}</h1>
              <p className="text-lg text-silver-200 leading-relaxed">{model.summary}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button as="link" to={`/test-drive?model=${encodeURIComponent(model.name)}`} variant="primary" showArrow>
                  Book a Test Drive
                </Button>
                <Button as="a" href={whatsAppHref} target="_blank" rel="noopener noreferrer" variant="secondary">
                  <MessageCircle className="h-4 w-4" />
                  <span>Enquire on WhatsApp</span>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3" data-cursor="drag">
              <Swiper
                modules={[Navigation, Pagination, Thumbs]}
                pagination={{ type: 'fraction' }}
                thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
                spaceBetween={16}
                className="overflow-hidden rounded-[24px] border border-white/10"
              >
                {model.gallery.map((img, idx) => (
                  <SwiperSlide key={`${img.id}-${idx}`}>
                    <div className="aspect-[16/10] w-full">
                      <ImageWithBlur image={img} priority={idx === 0} className="h-full w-full" />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              <Swiper
                onSwiper={setThumbsSwiper}
                spaceBetween={12}
                slidesPerView={3}
                watchSlidesProgress
                className="max-w-md"
              >
                {model.gallery.map((img, idx) => (
                  <SwiperSlide key={`thumb-${img.id}-${idx}`} className="cursor-pointer">
                    <div className="aspect-[16/10] overflow-hidden rounded-xl border border-white/15 opacity-75 hover:opacity-100 transition-opacity">
                      <ImageWithBlur image={img} className="h-full w-full" />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights & Availability */}
      <section className="bg-[#F4F6F9] py-20 dark:bg-graphite">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:px-16">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0C0F14] dark:text-silver-50">
              Key Highlights
            </h2>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {model.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-black/10 bg-white p-5 text-sm leading-relaxed text-[#0C0F14] dark:border-white/10 dark:bg-obsidian dark:text-silver-200"
                >
                  <Check className="h-4 w-4 shrink-0 text-accent-500 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-2xl border border-black/10 bg-white/80 p-6 text-sm leading-relaxed text-[#454E5E] dark:border-white/10 dark:bg-obsidian/60 dark:text-silver-300">
              <p>
                Specifications and availability are confirmed by the dealership. Visit the official{' '}
                <a
                  href={LINKS.mercedesNigeriaHome}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-accent-600 hover:underline dark:text-accent-300"
                >
                  <span>Mercedes-Benz Nigeria site</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>{' '}
                for full model information.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <SpotlightCard featured className="p-8 space-y-6">
              <Eyebrow>Showroom Enquiry</Eyebrow>
              <h3 className="font-heading text-2xl font-semibold text-[#0C0F14] dark:text-silver-50">
                Availability: please enquire
              </h3>
              <p className="text-sm leading-relaxed text-[#454E5E] dark:text-silver-300">
                Speak directly with our Lekki Phase 1 sales desk to confirm incoming units, trim
                options, or test drive schedules for the {model.name}.
              </p>
              <div className="flex flex-col gap-3">
                <Button as="link" to="/contact" variant="primary" showArrow className="w-full">
                  Enquire About {model.name}
                </Button>
                <Button as="a" href={BUSINESS.phoneHref} variant="secondary" className="w-full">
                  <Phone className="h-4 w-4" />
                  <span>Call {BUSINESS.phoneDisplay}</span>
                </Button>
                <Button
                  as="a"
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  className="w-full"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Sales</span>
                </Button>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>
    </>
  );
}
