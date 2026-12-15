import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../../data/images';
import { SERVICE_OFFERINGS } from '../../data/services';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { cn } from '../../lib/cn';

const PREVIEW_IMAGES = [
  IMAGES.serviceBay,
  IMAGES.detailWorkshopLift,
  IMAGES.detailWheel,
  IMAGES.vClassPrimary,
];

export function ServicesTeaser() {
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0, active: false });

  return (
    <section className="relative bg-[#E9EDF3] py-24 lg:py-32 dark:bg-graphite">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-14">
          <SectionHeading
            eyebrow="After-Sales & Support"
            title="Workshop care and genuine spare parts."
            description="From routine maintenance to genuine Mercedes-Benz parts supplied through Weststar Associates Limited, our Lekki team supports ownership end to end."
          />
          <Button as="link" to="/services" variant="secondary" showArrow>
            Explore Services
          </Button>
        </div>

        <div
          className="relative divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10"
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            setCursorPos({
              x: e.clientX - rect.left,
              y: e.clientY - rect.top,
              active: true,
            });
          }}
          onMouseLeave={() => setCursorPos((prev) => ({ ...prev, active: false }))}
        >
          {/* Cursor-following floating preview on desktop */}
          {cursorPos.active && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute z-20 hidden lg:block h-44 w-64 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-white/20 shadow-deep-lift transition-transform duration-150 ease-out"
              style={{
                left: cursorPos.x,
                top: cursorPos.y,
              }}
            >
              <img
                src={PREVIEW_IMAGES[hoveredIdx]?.url ?? IMAGES.serviceBay.url}
                alt=""
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          )}

          {SERVICE_OFFERINGS.map((service, idx) => (
            <Link
              key={service.id}
              to={service.href}
              onMouseEnter={() => setHoveredIdx(idx)}
              onFocus={() => setHoveredIdx(idx)}
              className={cn(
                'group relative z-10 grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:items-center transition-colors',
                'hover:bg-black/[0.02] dark:hover:bg-white/[0.02] px-2 sm:px-4 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400'
              )}
            >
              <div className="md:col-span-2 font-display text-3xl text-silver-500 tabular-nums">
                {service.number}.
              </div>
              <div className="md:col-span-4">
                <h3 className="font-heading text-xl font-semibold text-[#0C0F14] dark:text-silver-50 group-hover:text-accent-600 dark:group-hover:text-accent-300 transition-colors">
                  {service.title}
                </h3>
              </div>
              <div className="md:col-span-4 text-sm leading-relaxed text-[#454E5E] dark:text-silver-300">
                {service.summary}
              </div>
              <div className="md:col-span-2 flex md:justify-end items-center gap-2 font-heading text-xs font-semibold text-[#0C0F14] dark:text-silver-200">
                <span>{service.ctaLabel}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
