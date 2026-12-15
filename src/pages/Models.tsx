import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { filterModels, MODEL_CATEGORIES, MODELS, type ModelCategory } from '../data/models';
import { buildBreadcrumbSchema } from '../lib/schema';
import { cn } from '../lib/cn';
import { Button } from '../components/ui/Button';
import { ImageWithBlur } from '../components/ui/ImageWithBlur';
import { Eyebrow } from '../components/ui/SectionHeading';
import { Seo } from '../components/ui/Seo';
import { TiltCard } from '../components/ui/TiltCard';

export default function Models() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') as 'All' | ModelCategory | null;
  const [category, setCategory] = useState<'All' | ModelCategory>(
    initialCat && MODEL_CATEGORIES.includes(initialCat) ? initialCat : 'All'
  );
  const [query, setQuery] = useState('');

  useEffect(() => {
    const paramCat = searchParams.get('category') as 'All' | ModelCategory | null;
    if (paramCat && MODEL_CATEGORIES.includes(paramCat)) {
      setCategory(paramCat);
    }
  }, [searchParams]);

  const filtered = useMemo(() => filterModels(MODELS, category, query), [category, query]);

  const handleCategoryChange = (next: 'All' | ModelCategory) => {
    setCategory(next);
    if (next === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', next);
    }
    setSearchParams(searchParams, { replace: true });
  };

  return (
    <>
      <Seo
        title="Mercedes-Benz Models | Sunny Motors Limited (Lekki)"
        description="Browse Mercedes-Benz passenger cars, SUVs, coupes, electric lineup, and vans represented by Sunny Motors Limited in Lekki Phase 1, Lagos."
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', item: '/' },
            { name: 'Models', item: '/models' },
          ]),
        ]}
      />

      <section className="bg-obsidian py-16 sm:py-24 text-silver-50">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16 space-y-4">
          <Eyebrow className="text-accent-300">Vehicle Portfolio</Eyebrow>
          <h1 className="font-display fluid-h1 font-semibold">Mercedes-Benz Models</h1>
          <p className="max-w-2xl text-base sm:text-lg text-silver-300">
            Explore passenger sedans, SUVs, four-door coupes, the EQ electric range, and executive
            or commercial vans. Please enquire with our Lekki showroom for current availability.
          </p>
        </div>
      </section>

      {/* Sticky filter bar */}
      <div className="sticky top-16 lg:top-[72px] z-20 border-y border-black/10 bg-white/90 backdrop-blur-xl dark:border-white/10 dark:bg-graphite/90">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-4 py-4 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-16">
          <div role="tablist" aria-label="Filter models by category" className="flex flex-wrap items-center gap-1.5">
            {MODEL_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(cat)}
                  className={cn(
                    'rounded-full px-4 py-2 font-heading text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400',
                    active
                      ? 'bg-[#0C0F14] text-white dark:bg-silver-50 dark:text-obsidian'
                      : 'text-[#454E5E] hover:bg-black/5 dark:text-silver-300 dark:hover:bg-white/10'
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-silver-500" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search models"
              placeholder="Search models..."
              className="w-full rounded-full border border-black/15 bg-[#F4F6F9] py-2 pl-10 pr-9 text-sm text-[#0C0F14] placeholder:text-silver-500 focus:border-accent-500 focus:outline-none dark:border-white/15 dark:bg-obsidian dark:text-silver-50"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-silver-500 hover:text-silver-100"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      <section className="bg-[#F4F6F9] py-14 sm:py-20 dark:bg-obsidian">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16">
          <p className="mb-8 text-xs font-heading uppercase tracking-[0.16em] text-[#454E5E] dark:text-silver-400 tabular-nums">
            Showing {filtered.length} {filtered.length === 1 ? 'model' : 'models'}
          </p>

          {filtered.length === 0 ? (
            <div className="rounded-[24px] border border-black/10 bg-white p-12 text-center space-y-4 dark:border-white/10 dark:bg-graphite">
              <p className="font-heading text-lg font-medium text-[#0C0F14] dark:text-silver-100">
                No models match "{query}".
              </p>
              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  setQuery('');
                  handleCategoryChange('All');
                }}
              >
                Reset Filters
              </Button>
            </div>
          ) : (
            <motion.div layout className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filtered.map((model) => (
                  <motion.div
                    layout
                    key={model.slug}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      to={`/models/${model.slug}`}
                      data-cursor="view"
                      className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 rounded-[24px]"
                    >
                      <TiltCard className="h-full flex flex-col">
                        <div className="relative aspect-[4/3] w-full overflow-hidden">
                          <ImageWithBlur
                            image={model.heroImage}
                            secondaryImage={model.gallery[1]}
                            className="h-full w-full"
                          />
                        </div>
                        <div className="flex flex-1 flex-col justify-between p-6">
                          <div>
                            <p className="text-xs text-[#454E5E] dark:text-silver-400">
                              {model.category} · {model.bodyStyle}
                            </p>
                            <div className="mt-2 flex items-start justify-between gap-3">
                              <h2 className="font-heading text-xl font-semibold text-[#0C0F14] dark:text-silver-50">
                                {model.name}
                              </h2>
                              <ArrowUpRight className="h-5 w-5 shrink-0 text-silver-500 group-hover:text-accent-400" />
                            </div>
                            <p className="mt-2.5 text-sm leading-relaxed text-[#454E5E] dark:text-silver-300">
                              {model.tagline}
                            </p>
                          </div>

                          <div className="mt-6 border-t border-black/10 dark:border-white/10 pt-4 flex items-center justify-between text-xs">
                            <span className="text-[#454E5E] dark:text-silver-400">
                              Availability: Please enquire
                            </span>
                            <span className="font-heading font-semibold text-accent-600 dark:text-accent-300">
                              Explore
                            </span>
                          </div>
                        </div>
                      </TiltCard>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
}
