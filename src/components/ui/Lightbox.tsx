import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { type StudioImage } from '../../data/images';
import { cn } from '../../lib/cn';

interface LightboxProps {
  images: StudioImage[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function Lightbox({ images, activeIndex, onClose, onChangeIndex }: LightboxProps) {
  const [zoomed, setZoomed] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < images.length;
  const current = isOpen ? images[activeIndex] : null;

  useEffect(() => {
    setZoomed(false);
  }, [activeIndex]);

  useEffect(() => {
    if (!isOpen) return;
    closeButtonRef.current?.focus();

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && activeIndex !== null) {
        onChangeIndex((activeIndex + 1) % images.length);
      } else if (event.key === 'ArrowLeft' && activeIndex !== null) {
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, activeIndex, images.length, onClose, onChangeIndex]);

  if (!isOpen || !current) return null;

  const goPrev = () => onChangeIndex((activeIndex! - 1 + images.length) % images.length);
  const goNext = () => onChangeIndex((activeIndex! + 1) % images.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Image viewer: ${current.title}`}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-obsidian/95 p-4 sm:p-8 backdrop-blur-2xl"
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const delta = endX - touchStartX.current;
        if (Math.abs(delta) > 48) {
          if (delta < 0) goNext();
          else goPrev();
        }
        touchStartX.current = null;
      }}
    >
      <div className="flex items-center justify-between gap-4 text-silver-200">
        <div className="min-w-0">
          <p className="font-heading text-sm font-semibold text-silver-50 truncate">{current.title}</p>
          <p className="text-xs text-silver-400 tabular-nums">
            {activeIndex! + 1} / {images.length} · {current.credit}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-silver-100 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400"
          >
            {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
          </button>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close image viewer"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-silver-100 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="relative flex flex-1 items-center justify-center overflow-hidden py-4">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous image"
          className="absolute left-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-obsidian/80 text-silver-100 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <img
          src={current.url}
          alt={current.alt}
          referrerPolicy="no-referrer"
          className={cn(
            'max-h-[75vh] max-w-full rounded-[20px] object-contain transition-transform duration-500 ease-expo-out select-none',
            zoomed ? 'scale-125 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
          )}
          onClick={() => setZoomed((z) => !z)}
        />

        <button
          type="button"
          onClick={goNext}
          aria-label="Next image"
          className="absolute right-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-obsidian/80 text-silver-100 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <p className="text-center text-xs text-silver-400">{current.alt}</p>
    </div>
  );
}
