import { useCallback, useRef, useState, type MouseEvent } from 'react';
import { useReducedMotion } from './useReducedMotion';
import { useMediaQuery } from './useMediaQuery';

export function useTilt(maxDegrees = 8) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, mx: 50, my: 50, active: false });
  const reducedMotion = useReducedMotion();
  const isFinePointer = useMediaQuery('(pointer: fine)');

  const onMouseMove = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      if (reducedMotion || !isFinePointer || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * 2 * maxDegrees;
      const rotateX = (0.5 - py) * 2 * maxDegrees;
      setTilt({
        rotateX,
        rotateY,
        mx: Math.round(px * 100),
        my: Math.round(py * 100),
        active: true,
      });
    },
    [maxDegrees, reducedMotion, isFinePointer]
  );

  const onMouseLeave = useCallback(() => {
    setTilt({ rotateX: 0, rotateY: 0, mx: 50, my: 50, active: false });
  }, []);

  return { ref, tilt, onMouseMove, onMouseLeave };
}
