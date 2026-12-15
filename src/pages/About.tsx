import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { ExternalLink, Instagram, Star } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { IMAGES } from '../data/images';
import { LINKS } from '../data/links';
import { buildBreadcrumbSchema } from '../lib/schema';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Button } from '../components/ui/Button';
import { Counter } from '../components/ui/Counter';
import { ImageWithBlur } from '../components/ui/ImageWithBlur';
import { Eyebrow } from '../components/ui/SectionHeading';
import { Seo } from '../components/ui/Seo';

const STORY_WORDS =
  'Sunny Motors Limited (Lekki) is an authorized Mercedes-Benz dealership serving Lagos from Lekki Phase One. Accredited under Weststar Associates Limited, the authorized general distributor of Mercedes-Benz in Nigeria since February 2008, our Lekki showroom and service team represent Mercedes-Benz passenger cars and vans with genuine spare parts support.'.split(
    ' '
  );

function ScrollWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = (index / total) * 0.85;
  const end = Math.min(1, start + 0.15);
  const opacity = useTransform(progress, [start, end], [0.25, 1]);

  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.28em]">
      {word}
    </motion.span>
  );
}

export default function About() {
  const storyRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ['start 70%', 'end 60%'],
  });

  return (
    <>
      <Seo
        title="About Sunny Motors Limited (Lekki) | Authorized Dealer"
        description="Learn about Sunny Motors Limited (Lekki), an accredited Mercedes-Benz dealership under Weststar Associates Limited in Lagos."
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', item: '/' },
            { name: 'About', item: '/about' },
          ]),
        ]}
      />

      <section className="bg-obsidian py-20 lg:py-28 text-silver-50">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:px-16">
          <div className="lg:col-span-6 space-y-5">
            <Eyebrow className="text-accent-300">About the Dealership</Eyebrow>
            <h1 className="font-display fluid-h1 font-semibold">
              Authorized Mercedes-Benz Representation in Lekki.
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-silver-300">
              Located at {BUSINESS.shortAddress}, we focus on Mercedes-Benz passenger cars, vans,
              after-sales workshop care, and genuine spare parts enquiries.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button as="link" to="/weststar" variant="primary" showArrow>
                Weststar Network
              </Button>
              <Button
                as="a"
                href={LINKS.officialDealerPage}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
              >
                <span>Official Dealer Listing</span>
                <ExternalLink className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[24px] border border-white/10">
              <ImageWithBlur image={IMAGES.showroomHero} priority className="aspect-[16/10] w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Scroll-linked word highlight narrative */}
      <section ref={storyRef} className="bg-graphite py-24 lg:py-36 text-silver-50">
        <div className="mx-auto max-w-4xl px-4 sm:px-8">
          <Eyebrow className="text-accent-300 mb-6">Verified Credentials</Eyebrow>
          {reducedMotion ? (
            <p className="font-display text-3xl sm:text-5xl leading-[1.2] text-silver-50">
              {STORY_WORDS.join(' ')}
            </p>
          ) : (
            <p className="font-display text-3xl sm:text-5xl leading-[1.2] text-silver-50">
              {STORY_WORDS.map((word, idx) => (
                <ScrollWord
                  key={`${word}-${idx}`}
                  word={word}
                  index={idx}
                  total={STORY_WORDS.length}
                  progress={scrollYProgress}
                />
              ))}
            </p>
          )}
        </div>
      </section>

      {/* Verified public facts */}
      <section className="bg-[#F4F6F9] py-20 dark:bg-obsidian">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-[24px] border border-black/10 bg-white p-8 dark:border-white/10 dark:bg-graphite">
              <p className="eyebrow text-[#454E5E] dark:text-silver-400">Google Rating</p>
              <p className="mt-3 flex items-baseline gap-2 font-display text-5xl font-semibold text-[#0C0F14] dark:text-silver-50">
                <Counter target={BUSINESS.googleRating} decimals={1} />
                <Star className="h-5 w-5 text-accent-500" fill="currentColor" />
              </p>
              <p className="mt-2 text-sm text-[#454E5E] dark:text-silver-300 tabular-nums">
                From {BUSINESS.googleReviewCount} Google reviews
              </p>
            </div>

            <div className="rounded-[24px] border border-black/10 bg-white p-8 dark:border-white/10 dark:bg-graphite">
              <p className="eyebrow text-[#454E5E] dark:text-silver-400">Instagram</p>
              <p className="mt-3 font-display text-5xl font-semibold text-[#0C0F14] dark:text-silver-50">
                {BUSINESS.instagramFollowers}
              </p>
              <a
                href={LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-accent-600 hover:underline dark:text-accent-300"
              >
                <Instagram className="h-4 w-4" />
                <span>{BUSINESS.instagramHandle}</span>
              </a>
            </div>

            <div className="rounded-[24px] border border-black/10 bg-white p-8 dark:border-white/10 dark:bg-graphite">
              <p className="eyebrow text-[#454E5E] dark:text-silver-400">General Distributor</p>
              <p className="mt-3 font-display text-5xl font-semibold text-[#0C0F14] dark:text-silver-50">
                <Counter target={BUSINESS.weststar.operatingYear} />
              </p>
              <p className="mt-2 text-sm text-[#454E5E] dark:text-silver-300">
                Weststar Associates Limited operating since {BUSINESS.weststar.operatingSince}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
