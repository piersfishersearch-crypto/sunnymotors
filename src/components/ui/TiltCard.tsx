import { type ReactNode } from 'react';
import { useTilt } from '../../hooks/useTilt';
import { cn } from '../../lib/cn';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxDegrees?: number;
}

export function TiltCard({ children, className, maxDegrees = 6 }: TiltCardProps) {
  const { ref, tilt, onMouseMove, onMouseLeave } = useTilt(maxDegrees);

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={cn(
        'card-glass group relative overflow-hidden border border-black/10 bg-white/85 dark:border-white/10 dark:bg-white/[0.04]',
        'transition-transform duration-300 ease-expo-out will-change-transform',
        className
      )}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(380px circle at ${tilt.mx}% ${tilt.my}%, var(--spotlight-tint), transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
