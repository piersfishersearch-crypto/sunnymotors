import { useState } from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { LINKS } from '../data/links';
import { buildBreadcrumbSchema } from '../lib/schema';
import { cn } from '../lib/cn';
import { Button } from '../components/ui/Button';
import { Eyebrow } from '../components/ui/SectionHeading';
import { Seo } from '../components/ui/Seo';

const CITY_PINS = [
  { id: 'lagos', city: 'Lagos', x: 118, y: 245, dealers: 'Sunny Motors (Lekki), M-B Automobile Services, Skymit Motors' },
  { id: 'abuja', city: 'Abuja', x: 245, y: 162, dealers: 'Barbedos Cars Limited' },
  { id: 'kaduna', city: 'Kaduna', x: 252, y: 112, dealers: 'Barbedos Cars Limited' },
  { id: 'enugu', city: 'Enugu', x: 255, y: 248, dealers: 'Tetralog Nigeria Limited' },
];

export default function Weststar() {
  const [selectedDealer, setSelectedDealer] = useState<string>(BUSINESS.weststar.network[0].name);
  const activeDealer =
    BUSINESS.weststar.network.find((d) => d.name === selectedDealer) ?? BUSINESS.weststar.network[0];

  return (
    <>
      <Seo
        title="Weststar & Mercedes-Benz Nigeria Network | Sunny Motors Lekki"
        description="Learn how Sunny Motors Limited (Lekki) connects to Weststar Associates Limited and accredited Mercedes-Benz dealerships across Nigeria."
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', item: '/' },
            { name: 'Weststar Network', item: '/weststar' },
          ]),
        ]}
      />

      <section className="bg-obsidian py-20 lg:py-28 text-silver-50">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16 space-y-5">
          <Eyebrow className="text-accent-300">National Distributor Network</Eyebrow>
          <h1 className="font-display fluid-h1 font-semibold max-w-4xl">
            {BUSINESS.weststar.name} & Accredited Dealers
          </h1>
          <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-silver-300">
            {BUSINESS.weststar.name} is the authorized general distributor of Mercedes-Benz in
            Nigeria, operating since {BUSINESS.weststar.operatingSince}. {BUSINESS.weststar.scope}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              as="a"
              href={LINKS.mercedesNigeriaLocate}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
            >
              <span>Official Dealer Locator</span>
              <ExternalLink className="h-4 w-4" />
            </Button>
            <Button
              as="a"
              href={LINKS.mercedesNigeriaLinkedIn}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
            >
              <span>Mercedes-Benz Nigeria LinkedIn</span>
              <ExternalLink className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-[#F4F6F9] py-20 lg:py-28 dark:bg-graphite">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:px-16">
          {/* Interactive dealer list */}
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-heading text-xl font-semibold text-[#0C0F14] dark:text-silver-50 mb-4">
              Accredited Dealership Network
            </h2>
            {BUSINESS.weststar.network.map((dealer) => {
              const active = dealer.name === selectedDealer;
              return (
                <button
                  key={dealer.name}
                  type="button"
                  onClick={() => setSelectedDealer(dealer.name)}
                  className={cn(
                    'w-full text-left rounded-2xl border p-5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400',
                    active
                      ? 'border-accent-500 bg-white shadow-sm dark:border-accent-400 dark:bg-obsidian'
                      : 'border-black/10 bg-white/60 hover:bg-white dark:border-white/10 dark:bg-obsidian/50 dark:hover:bg-obsidian'
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-heading text-base font-semibold text-[#0C0F14] dark:text-silver-50">
                      {dealer.name}
                    </span>
                    <span className="text-xs font-medium text-accent-600 dark:text-accent-300">
                      {dealer.cities}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#454E5E] dark:text-silver-300">
                    {dealer.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Simple animated Nigeria SVG pin schematic */}
          <div className="lg:col-span-6">
            <div className="sticky top-28 rounded-[24px] border border-black/10 bg-obsidian p-8 text-silver-50 dark:border-white/10">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <Eyebrow className="text-accent-300">Nigeria Coverage</Eyebrow>
                  <p className="mt-1 font-heading text-lg font-semibold">{activeDealer.name}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs text-silver-300">
                  <MapPin className="h-4 w-4 text-accent-400" />
                  <span>{activeDealer.cities}</span>
                </span>
              </div>

              <svg viewBox="0 0 420 320" className="w-full h-auto" aria-label="Nigeria accredited dealer city map">
                {/* Abstract Nigeria outline silhouette */}
                <path
                  d="M78 72 L145 52 L222 44 L318 46 L362 82 L348 148 L314 198 L286 254 L230 282 L176 266 L108 258 L64 236 L58 170 L72 114 Z"
                  fill="#151922"
                  stroke="#2F3642"
                  strokeWidth="2"
                />
                {CITY_PINS.map((pin) => {
                  const highlighted = activeDealer.cities.toLowerCase().includes(pin.city.toLowerCase());
                  return (
                    <g key={pin.id}>
                      {highlighted && (
                        <circle cx={pin.x} cy={pin.y} r="18" fill="rgba(127,176,255,0.2)">
                          <animate attributeName="r" values="10;22;10" dur="2.2s" repeatCount="indefinite" />
                        </circle>
                      )}
                      <circle
                        cx={pin.x}
                        cy={pin.y}
                        r={highlighted ? 6 : 4}
                        fill={highlighted ? '#7FB0FF' : '#97A2B4'}
                      />
                      <text
                        x={pin.x + 10}
                        y={pin.y + 4}
                        fill={highlighted ? '#F5F7FA' : '#97A2B4'}
                        fontSize="12"
                        fontFamily="Sora, sans-serif"
                      >
                        {pin.city}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
