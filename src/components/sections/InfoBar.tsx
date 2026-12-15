import { Clock, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { BUSINESS } from '../../data/business';
import { OpenNowBadge } from '../ui/Badge';

export function InfoBar() {
  return (
    <section
      id="home-info"
      aria-label="Dealership quick details"
      className="border-y border-black/10 bg-white dark:border-white/10 dark:bg-graphite"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-black/10 sm:grid-cols-2 lg:grid-cols-4 lg:divide-y-0 lg:divide-x dark:divide-white/10 px-4 sm:px-8 lg:px-16">
        <div className="flex items-start gap-3 py-5 lg:pr-6">
          <MapPin className="h-4 w-4 shrink-0 text-accent-500 dark:text-accent-400 mt-1" />
          <div>
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#454E5E] dark:text-silver-400">
              Lekki Showroom
            </p>
            <p className="mt-1 text-sm font-medium text-[#0C0F14] dark:text-silver-100">
              {BUSINESS.address}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 py-5 sm:pl-6 lg:px-6">
          <Clock className="h-4 w-4 shrink-0 text-accent-500 dark:text-accent-400 mt-1" />
          <div>
            <div className="flex items-center gap-3">
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#454E5E] dark:text-silver-400">
                Opening Hours
              </p>
              <OpenNowBadge compact />
            </div>
            <p className="mt-1 text-sm font-medium text-[#0C0F14] dark:text-silver-100">
              Mon–Fri 09:00 – 17:00
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 py-5 lg:px-6">
          <Phone className="h-4 w-4 shrink-0 text-accent-500 dark:text-accent-400 mt-1" />
          <div>
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#454E5E] dark:text-silver-400">
              Sales & Service
            </p>
            <a
              href={BUSINESS.phoneHref}
              className="mt-1 inline-block text-sm font-semibold tabular-nums text-[#0C0F14] hover:text-accent-600 dark:text-silver-100 dark:hover:text-accent-300"
            >
              {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="flex items-start gap-3 py-5 sm:pl-6">
          <ShieldCheck className="h-4 w-4 shrink-0 text-accent-500 dark:text-accent-400 mt-1" />
          <div>
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#454E5E] dark:text-silver-400">
              Accreditation
            </p>
            <p className="mt-1 text-sm font-medium text-[#0C0F14] dark:text-silver-100">
              Authorized Dealer · Weststar Network
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
