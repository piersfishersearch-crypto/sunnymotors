import { Link } from 'react-router-dom';
import { BUSINESS } from '../../data/business';
import { MODELS } from '../../data/models';
import { Button } from '../ui/Button';
import { Counter } from '../ui/Counter';
import { Marquee } from '../ui/Marquee';
import { Reveal } from '../ui/Reveal';
import { Eyebrow } from '../ui/SectionHeading';

export function NetworkStrip() {
  const firstRow = MODELS.slice(0, 7).map((m) => (
    <Link
      key={m.slug}
      to={`/models/${m.slug}`}
      className="font-display text-3xl sm:text-4xl text-[#0C0F14]/80 hover:text-accent-600 dark:text-silver-200 dark:hover:text-accent-300 transition-colors whitespace-nowrap"
    >
      {m.name}
    </Link>
  ));

  const secondRow = MODELS.slice(6).map((m) => (
    <Link
      key={m.slug}
      to={`/models/${m.slug}`}
      className="font-display italic text-3xl sm:text-4xl text-[#454E5E] hover:text-accent-600 dark:text-silver-400 dark:hover:text-accent-300 transition-colors whitespace-nowrap"
    >
      {m.name}
    </Link>
  ));

  return (
    <section className="bg-white py-24 lg:py-32 dark:bg-obsidian border-y border-black/10 dark:border-white/10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end mb-16">
          <Reveal className="lg:col-span-7 space-y-4">
            <Eyebrow>Accredited Nigerian Network</Eyebrow>
            <h2 className="section-title text-[#0C0F14] dark:text-silver-50">
              Backed by Weststar Associates Limited.
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-[#454E5E] dark:text-silver-300">
              Sunny Motors Limited (Lekki) is an accredited Mercedes-Benz dealership under{' '}
              {BUSINESS.weststar.name}, the authorized general distributor in Nigeria operating since{' '}
              {BUSINESS.weststar.operatingSince}. {BUSINESS.weststar.scope}
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#454E5E] dark:text-silver-400">
                Weststar Operating Since
              </p>
              <p className="mt-1 font-display text-4xl font-semibold text-[#0C0F14] dark:text-silver-50">
                <Counter target={BUSINESS.weststar.operatingYear} />
              </p>
            </div>
            <div className="sm:border-l sm:border-black/10 sm:dark:border-white/10 sm:pl-6 flex items-end">
              <Button as="link" to="/weststar" variant="secondary" showArrow>
                View Network
              </Button>
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 mb-16">
          {BUSINESS.weststar.network.map((dealer) => (
            <div
              key={dealer.name}
              className="rounded-2xl border border-black/10 bg-[#F4F6F9] p-5 dark:border-white/10 dark:bg-graphite"
            >
              <p className="font-heading text-sm font-semibold text-[#0C0F14] dark:text-silver-50">
                {dealer.name}
              </p>
              <p className="mt-1 text-xs text-accent-600 dark:text-accent-300">{dealer.cities}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3 border-t border-black/10 dark:border-white/10 pt-10">
        <Marquee items={firstRow} />
        <Marquee items={secondRow} reverse />
      </div>
    </section>
  );
}
