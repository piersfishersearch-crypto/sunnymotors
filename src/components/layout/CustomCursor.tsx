import { useEffect, useState } from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../lib/cn';

type CursorVariant = 'default' | 'link' | 'view' | 'drag';

export function CustomCursor() {
  const isFinePointer = useMediaQuery('(pointer: fine)');
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [ring, setRing] = useState({ x: -100, y: -100 });

  useEffect(() => {
    if (!isFinePointer || reducedMotion) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let raf = 0;

    const onMove = (event: MouseEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      setPos({ x: targetX, y: targetY });
      setVisible(true);

      const target = event.target as HTMLElement | null;
      const cursorZone = target?.closest('[data-cursor]')?.getAttribute('data-cursor');
      if (cursorZone === 'view') {
        setVariant('view');
      } else if (cursorZone === 'drag') {
        setVariant('drag');
      } else if (target?.closest('a, button, input, select, textarea, [role="button"]')) {
        setVariant('link');
      } else {
        setVariant('default');
      }
    };

    const onLeave = () => setVisible(false);

    const loop = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      setRing({ x: currentX, y: currentY });
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, [isFinePointer, reducedMotion]);

  if (!isFinePointer || reducedMotion || !visible) return null;

  const isExpanded = variant !== 'default';

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60]">
      <div
        className="fixed h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-400 mix-blend-difference"
        style={{ left: pos.x, top: pos.y }}
      />
      <div
        className={cn(
          'fixed -translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,background-color,border-color] duration-200 flex items-center justify-center',
          variant === 'default' && 'h-8 w-8 border-silver-300/40',
          variant === 'link' && 'h-12 w-12 border-accent-400/70 bg-accent-400/10',
          (variant === 'view' || variant === 'drag') &&
            'h-16 w-16 border-white/60 bg-obsidian/75 backdrop-blur-md text-[10px] font-heading uppercase tracking-widest text-silver-50'
        )}
        style={{ left: ring.x, top: ring.y }}
      >
        {variant === 'view' ? 'View' : variant === 'drag' ? 'Drag' : null}
      </div>
    </div>
  );
}
