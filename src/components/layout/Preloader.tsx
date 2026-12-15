import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BUSINESS } from '../../data/business';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const STORAGE_KEY = 'sunny_motors_preloader_seen';

export function Preloader() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return false;
    return !window.sessionStorage.getItem(STORAGE_KEY);
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;
    if (reducedMotion) {
      window.sessionStorage.setItem(STORAGE_KEY, '1');
      setVisible(false);
      return;
    }

    let frame = 0;
    const start = performance.now();
    const duration = 1200;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - ratio, 2.5);
      setProgress(Math.round(eased * 100));
      if (ratio < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          window.sessionStorage.setItem(STORAGE_KEY, '1');
          setVisible(false);
        }, 220);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible, reducedMotion]);

  const letters = BUSINESS.wordmark.split('');

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-obsidian px-6 text-silver-50"
        >
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-1 overflow-hidden">
              {letters.map((char, idx) => (
                <motion.span
                  key={`${char}-${idx}`}
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.03,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="font-heading text-2xl sm:text-4xl font-semibold tracking-[0.18em] text-silver-50"
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </div>
            <p className="eyebrow text-accent-300">LEKKI · LAGOS</p>
          </div>

          <div className="mt-10 w-48 space-y-2">
            <div className="h-[1px] w-full bg-white/15 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-silver-200 to-accent-400 transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-right font-heading text-xs text-silver-400 tabular-nums">
              {String(progress).padStart(3, '0')}%
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
