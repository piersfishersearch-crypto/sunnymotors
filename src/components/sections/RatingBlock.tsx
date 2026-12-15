import { ExternalLink, Instagram, Star } from 'lucide-react';
import { BUSINESS } from '../../data/business';
import { LINKS } from '../../data/links';
import { Button } from '../ui/Button';
import { Counter } from '../ui/Counter';
import { Reveal } from '../ui/Reveal';
import { SpotlightCard } from '../ui/SpotlightCard';
import { Eyebrow } from '../ui/SectionHeading';

export function RatingBlock() {
  return (
    <section className="bg-[#E9EDF3] py-20 lg:py-28 dark:bg-graphite">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <SpotlightCard featured className="h-full p-8 sm:p-10 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <Eyebrow>Verified Google Rating</Eyebrow>
                <div className="flex flex-wrap items-baseline gap-4">
                  <span className="font-display text-6xl sm:text-7xl font-semibold text-[#0C0F14] dark:text-silver-50">
                    <Counter target={BUSINESS.googleRating} decimals={1} />
                  </span>
                  <div className="flex items-center gap-1 text-accent-500 dark:text-accent-400" aria-label="4.4 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5"
                        fill={i < 4 ? 'currentColor' : 'none'}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-base text-[#454E5E] dark:text-silver-300">
                  Rated{' '}
                  <span className="font-semibold text-[#0C0F14] dark:text-silver-100 tabular-nums">
                    {BUSINESS.googleRating} stars
                  </span>{' '}
                  from{' '}
                  <span className="font-semibold text-[#0C0F14] dark:text-silver-100 tabular-nums">
                    <Counter target={BUSINESS.googleReviewCount} /> reviews
                  </span>{' '}
                  on Google for Sunny Motors Limited (Lekki).
                </p>
              </div>

              <div>
                <Button
                  as="a"
                  href={LINKS.googleReviews}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                >
                  <span>Read our reviews on Google</span>
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <SpotlightCard className="h-full p-8 sm:p-10 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <Eyebrow>Dealership Community</Eyebrow>
                <p className="font-display text-5xl sm:text-6xl font-semibold text-[#0C0F14] dark:text-silver-50">
                  {BUSINESS.instagramFollowers}
                </p>
                <p className="text-base text-[#454E5E] dark:text-silver-300">
                  Followers following updates from our Lekki showroom on Instagram ({BUSINESS.instagramHandle}).
                </p>
              </div>

              <div>
                <Button
                  as="a"
                  href={LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                >
                  <Instagram className="h-4 w-4" />
                  <span>Follow {BUSINESS.instagramHandle}</span>
                </Button>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
