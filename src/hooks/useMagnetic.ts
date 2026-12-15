import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';
import { useMediaQuery } from './useMediaQuery';

export function useMagnetic<T extends HTMLElement = HTMLElement>(maxDistance = 14, strength = 0.35) {
  const ref = useRef<T | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const reducedMotion = useReducedMotion();
  const isFinePointer = useMediaQuery('(pointer: fine)');

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion || !isFinePointer) return;

    const handleMove = (event: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = event.clientX - cx;
      const dy = event.clientY - cy;
      const dist = Math.hypot(dx, dy);

      if (dist < 90) {
        const x = Math.max(-maxDistance, Math.min(maxDistance, dx * strength));
        const y = Math.max(-maxDistance, Math.min(maxDistance, dy * strength));
        setOffset({ x, y });
      } else {
        setOffset({ x: 0, y: 0 });
      }
    };

    const handleLeave = () => setOffset({ x: 0, y: 0 });

    el.addEventListener('mousemove', handleMove);
    el.addEventListener('mouseleave', handleLeave);
    return () => {
      el.removeEventListener('mousemove', handleMove);
      el.removeEventListener('mouseleave', handleLeave);
    };
  }, [maxDistance, strength, reducedMotion, isFinePointer]);

  return { ref, offset };
}
