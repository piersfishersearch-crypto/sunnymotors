import { type ReactNode } from 'react';
import { cn } from '../../lib/cn';

interface MarqueeProps {
  items: ReactNode[];
  reverse?: boolean;
  className?: string;
}

export function Marquee({ items, reverse = false, className }: MarqueeProps) {
  return (
    <div className={cn('group relative overflow-hidden mask-fade-x select-none', className)}>
      <div
        className={cn(
          'flex w-max gap-10 py-3 group-hover:[animation-play-state:paused]',
          reverse ? 'animate-marquee-reverse' : 'animate-marquee'
        )}
      >
        {[0, 1].map((dupIndex) => (
          <div key={dupIndex} className="flex shrink-0 items-center gap-10" aria-hidden={dupIndex === 1}>
            {items.map((item, idx) => (
              <div key={`${dupIndex}-${idx}`} className="flex items-center gap-10">
                {item}
                <span aria-hidden="true" className="text-accent-400/50 text-sm">
                  /
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
