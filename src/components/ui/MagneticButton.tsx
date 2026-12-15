import { type ReactNode } from 'react';
import { useMagnetic } from '../../hooks/useMagnetic';
import { cn } from '../../lib/cn';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  maxDistance?: number;
}

export function MagneticButton({ children, className, maxDistance = 12 }: MagneticButtonProps) {
  const { ref, offset } = useMagnetic<HTMLDivElement>(maxDistance);

  return (
    <div
      ref={ref}
      className={cn('inline-block transition-transform duration-300 ease-expo-out', className)}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      }}
    >
      {children}
    </div>
  );
}
