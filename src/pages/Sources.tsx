import { ExternalLink } from 'lucide-react';
import { LINKS } from '../data/links';
import { buildBreadcrumbSchema } from '../lib/schema';
import { Eyebrow } from '../components/ui/SectionHeading';
import { Seo } from '../components/ui/Seo';
import { SpotlightCard } from '../components/ui/SpotlightCard';

export default function Sources() {
  return (
    <>
      <Seo
        title="Sources & Official Links | Sunny Motors Limited (Lekki)"
        description="Official Mercedes-Benz Nigeria links, social channels, press coverage, and public directory references for Sunny Motors Limited (Lekki)."
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', item: '/' },
            { name: 'Sources', item: '/sources' },
          ]),
        ]}
      />

      <section className="bg-obsidian py-16 sm:py-24 text-silver-50">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16 space-y-4">
          <Eyebrow className="text-accent-300">Reference Directory</Eyebrow>
          <h1 className="font-display fluid-h1 font-semibold">Sources & Official Links</h1>
          <p className="max-w-2xl text-base sm:text-lg text-silver-300">
            Official dealer portals, brand references, and supporting directories consulted for the
            information on this website.
          </p>
        </div>
      </section>

      <section className="bg-[#F4F6F9] py-16 sm:py-24 dark:bg-obsidian">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {LINKS.supportingSources.map((src) => (
              <a
                key={src.url}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 rounded-[24px]"
              >
                <SpotlightCard className="h-full p-7 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <p className="text-xs font-heading font-semibold uppercase tracking-[0.14em] text-accent-600 dark:text-accent-300">
                      {src.category}
                    </p>
                    <h2 className="font-heading text-lg font-semibold text-[#0C0F14] dark:text-silver-50">
                      {src.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-[#454E5E] dark:text-silver-300">
                      {src.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-heading font-semibold text-[#0C0F14] dark:text-silver-200">
                    <span className="truncate">{src.url}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </div>
                </SpotlightCard>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
