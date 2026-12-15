import { useMemo, useState } from 'react';
import { IMAGE_LIST, type StudioImage } from '../data/images';
import { buildBreadcrumbSchema } from '../lib/schema';
import { cn } from '../lib/cn';
import { ImageWithBlur } from '../components/ui/ImageWithBlur';
import { Lightbox } from '../components/ui/Lightbox';
import { Eyebrow } from '../components/ui/SectionHeading';
import { Seo } from '../components/ui/Seo';

type GalleryFilter = 'All' | 'Sedans & Coupes' | 'SUVs' | 'Electric' | 'Vans' | 'Showroom & Workshop';

const FILTERS: GalleryFilter[] = [
  'All',
  'Sedans & Coupes',
  'SUVs',
  'Electric',
  'Vans',
  'Showroom & Workshop',
];

function matchesFilter(img: StudioImage, filter: GalleryFilter): boolean {
  if (filter === 'All') return true;
  if (filter === 'Sedans & Coupes') return img.category === 'sedan' || img.category === 'coupe';
  if (filter === 'SUVs') return img.category === 'suv';
  if (filter === 'Electric') return img.category === 'electric';
  if (filter === 'Vans') return img.category === 'van';
  return img.category === 'showroom' || img.category === 'service' || img.category === 'detail';
}

export default function Gallery() {
  const [filter, setFilter] = useState<GalleryFilter>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visibleImages = useMemo(
    () => IMAGE_LIST.filter((img) => matchesFilter(img, filter)),
    [filter]
  );

  return (
    <>
      <Seo
        title="Gallery | Sunny Motors Limited (Lekki)"
        description="Studio photography gallery showcasing sedans, SUVs, electric vehicles, vans, and the Lekki showroom & service architecture."
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', item: '/' },
            { name: 'Gallery', item: '/gallery' },
          ]),
        ]}
      />

      <section className="bg-obsidian py-16 sm:py-24 text-silver-50">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16 space-y-4">
          <Eyebrow className="text-accent-300">Visual Archive</Eyebrow>
          <h1 className="font-display fluid-h1 font-semibold">Showroom & Studio Gallery</h1>
          <p className="max-w-2xl text-base sm:text-lg text-silver-300">
            Select any photograph to open full-screen view with keyboard arrow and swipe navigation.
          </p>

          <div className="flex flex-wrap gap-2 pt-4" role="tablist" aria-label="Filter gallery">
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={filter === item}
                onClick={() => setFilter(item)}
                className={cn(
                  'rounded-full px-4 py-2 font-heading text-xs font-medium transition-colors whitespace-nowrap',
                  filter === item
                    ? 'bg-silver-50 text-obsidian'
                    : 'border border-white/15 text-silver-300 hover:bg-white/10'
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F4F6F9] py-16 sm:py-24 dark:bg-graphite">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16">
          <div className="columns-1 gap-6 sm:columns-2 lg:columns-3 space-y-6">
            {visibleImages.map((img, idx) => (
              <button
                key={img.id}
                type="button"
                data-cursor="view"
                onClick={() => setLightboxIdx(idx)}
                className="group block w-full break-inside-avoid overflow-hidden rounded-[20px] border border-black/10 bg-white text-left dark:border-white/10 dark:bg-obsidian focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400"
              >
                <div className={cn('w-full overflow-hidden', idx % 3 === 0 ? 'aspect-[4/3]' : 'aspect-[16/10]')}>
                  <ImageWithBlur image={img} className="h-full w-full" />
                </div>
                <div className="flex items-center justify-between gap-2 px-5 py-3.5">
                  <span className="font-heading text-sm font-medium text-[#0C0F14] dark:text-silver-100">
                    {img.title}
                  </span>
                  <span className="text-xs capitalize text-[#454E5E] dark:text-silver-400">
                    {img.category}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <Lightbox
        images={visibleImages}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </>
  );
}
