import { cn } from '../../lib/cn';
import { Reveal } from './Reveal';

interface EyebrowProps {
  children: string;
  className?: string;
}

export function Eyebrow({ children, className }: EyebrowProps) {
  return (
    <p className={cn('eyebrow text-accent-600 dark:text-accent-300', className)}>
      {children}
    </p>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        'max-w-3xl space-y-4',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="section-title text-[#0C0F14] dark:text-silver-50">{title}</h2>
      {description && (
        <p className="text-base sm:text-lg leading-relaxed text-[#454E5E] dark:text-silver-300">
          {description}
        </p>
      )}
    </Reveal>
  );
}
