import { type ReactNode, useState, type MouseEvent } from 'react';
import { cn } from '../../lib/cn';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  featured?: boolean;
}

export function SpotlightCard({ children, className, featured = false }: SpotlightCardProps) {
  const [pos, setPos] = useState({ x: 50, y: 50, active: false });

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setPos({ x, y, active: true });
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setPos((prev) => ({ ...prev, active: false }))}
      className={cn(
        'card-glass relative overflow-hidden border border-black/10 bg-white/90 dark:border-white/10 dark:bg-white/[0.04]',
        featured && 'ring-1 ring-accent-400/35',
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(400px circle at ${pos.x}% ${pos.y}%, var(--spotlight-tint), transparent 60%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
