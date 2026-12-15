import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { MEGA_MENUS } from '../../data/navigation';

interface MegaMenuProps {
  menuKey: 'models' | 'services';
  onClose: () => void;
}

export function MegaMenu({ menuKey, onClose }: MegaMenuProps) {
  const items = MEGA_MENUS[menuKey];
  const [hoveredIndex, setHoveredIndex] = useState(0);
  const activeItem = items[hoveredIndex] ?? items[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      onMouseLeave={onClose}
      className="absolute left-0 right-0 top-full border-b border-black/10 bg-white/95 backdrop-blur-2xl shadow-deep-lift dark:border-white/10 dark:bg-graphite/95"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-8 px-8 py-8 lg:px-16">
        <div className="col-span-7 grid grid-cols-2 gap-3">
          {items.map((item, idx) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={onClose}
              onMouseEnter={() => setHoveredIndex(idx)}
              onFocus={() => setHoveredIndex(idx)}
              className="group flex flex-col justify-between rounded-2xl border border-black/5 bg-black/[0.02] p-5 transition-colors hover:border-accent-500/40 hover:bg-black/[0.04] dark:border-white/5 dark:bg-white/[0.02] dark:hover:border-accent-400/40 dark:hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="font-heading text-base font-semibold text-[#0C0F14] dark:text-silver-50">
                  {item.label}
                </span>
                <ArrowUpRight className="h-4 w-4 text-silver-500 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-400" />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#454E5E] dark:text-silver-400">
                {item.description}
              </p>
            </Link>
          ))}
        </div>

        <div className="col-span-5 overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 bg-obsidian relative aspect-[16/10]">
          {activeItem?.imageUrl && (
            <img
              src={activeItem.imageUrl}
              alt={activeItem.label}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-500 ease-expo-out"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-4 left-5 right-5">
            <p className="eyebrow text-accent-300">Lekki Showroom</p>
            <p className="mt-1 font-heading text-base font-medium text-silver-50">
              {activeItem?.label}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
