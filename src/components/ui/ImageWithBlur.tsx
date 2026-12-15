import { useState } from 'react';
import { type StudioImage } from '../../data/images';
import { cn } from '../../lib/cn';

interface ImageWithBlurProps {
  image: StudioImage;
  secondaryImage?: StudioImage;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  sizes?: string;
}

export function ImageWithBlur({
  image,
  secondaryImage,
  priority = false,
  className,
  imgClassName,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
}: ImageWithBlurProps) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  return (
    <div
      className={cn(
        'group/img relative overflow-hidden bg-gradient-to-br from-graphite via-steel to-obsidian',
        className
      )}
    >
      {!loaded && !errored && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-silver-900/50 via-steel to-obsidian"
        />
      )}

      {errored ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-silver-500">
          <svg
            viewBox="0 0 120 44"
            fill="none"
            className="h-10 w-28 text-silver-600"
            aria-hidden="true"
          >
            <path
              d="M12 31H24M24 31C24 34.866 27.134 38 31 38C34.866 38 38 34.866 38 31M24 31H80M80 31C80 34.866 83.134 38 87 38C90.866 38 94 34.866 94 31M94 31H108C109.657 31 111 29.657 111 28V23C111 20.5 108.5 18.5 104 17.5L88 14L72 6.5C69 5.2 65 4.5 60 4.5H40C34 4.5 29 7 24 12L14 16.5C10.5 18 9 20.5 9 24V28C9 29.657 10.343 31 12 31Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-heading text-xs text-silver-400 text-center">{image.title}</span>
        </div>
      ) : (
        <>
          <img
            src={image.url}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes={sizes}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : 'auto'}
            referrerPolicy="no-referrer"
            onLoad={() => setLoaded(true)}
            onError={() => setErrored(true)}
            style={{
              objectPosition: image.focalPoint,
              filter: image.toneFilter,
            }}
            className={cn(
              'h-full w-full object-cover transition-all duration-700 ease-expo-out',
              'group-hover/img:scale-[1.06]',
              loaded ? 'opacity-100 blur-0' : 'opacity-0 blur-sm',
              imgClassName
            )}
          />
          {secondaryImage && (
            <img
              src={secondaryImage.url}
              alt=""
              aria-hidden="true"
              width={secondaryImage.width}
              height={secondaryImage.height}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              style={{
                objectPosition: secondaryImage.focalPoint,
                filter: secondaryImage.toneFilter,
              }}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700 ease-expo-out group-hover/img:opacity-100"
            />
          )}
        </>
      )}
    </div>
  );
}
