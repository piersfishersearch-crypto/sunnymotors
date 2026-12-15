import { type ReactNode } from 'react';
import { motion } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../lib/cn';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: 'up' | 'clip' | 'blur';
}

export function Reveal({ children, className, delay = 0, variant = 'up' }: RevealProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initial =
    variant === 'clip'
      ? { opacity: 0, clipPath: 'inset(12% 0% 12% 0%)' }
      : variant === 'blur'
        ? { opacity: 0, filter: 'blur(10px)', y: 16 }
        : { opacity: 0, y: 28 };

  const animate =
    variant === 'clip'
      ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }
      : variant === 'blur'
        ? { opacity: 1, filter: 'blur(0px)', y: 0 }
        : { opacity: 1, y: 0 };

  return (
    <motion.div
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: variant === 'clip' ? 1.0 : 0.85,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
