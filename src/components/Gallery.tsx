import React, { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { INITIAL_PHOTOS, HOTEL_IMAGES, SITE_CONFIG } from '../data/hotelData';

const PHOTOS = INITIAL_PHOTOS;

export const Gallery: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const prev = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i - 1 + PHOTOS.length) % PHOTOS.length)),
    []
  );
  const next = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i + 1) % PHOTOS.length)),
    []
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openIndex, close, prev, next]);

  const showVideoSlot = SITE_CONFIG.hasVideo || import.meta.env.DEV;

  return (
    <section id="gallery" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-semibold leading-tight text-[#0E2A33] sm:text-4xl">See the hotel</h2>
        <p className="mt-4 max-w-xl text-lg text-[#4A6169]">
          From the entrance on Al Arab Street to the pool and the rooms.
        </p>

        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {PHOTOS.map((photo, i) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setOpenIndex(i)}
              className={`group relative aspect-[4/3] cursor-zoom-in overflow-hidden rounded-2xl bg-[#0A1E25]`}
              aria-label={`Open photo: ${photo.caption}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>
          ))}
        </div>

        {showVideoSlot && (
          <div className="mt-16">
            <h3 className="text-2xl font-semibold text-[#0E2A33]">Video tour</h3>
            <div className="relative mt-6 aspect-video overflow-hidden rounded-3xl bg-[#0A1E25]">
              {SITE_CONFIG.hasVideo ? (
                <video
                  controls
                  preload="metadata"
                  poster={SITE_CONFIG.videoPoster}
                  className="h-full w-full object-cover"
                >
                  <source src={SITE_CONFIG.videoSrc} type="video/mp4" />
                </video>
              ) : (
                <>
                  <img
                    src={HOTEL_IMAGES.lobby}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-xl"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center text-white">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/15">
                      <Play className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <p className="max-w-md text-sm text-white/80">
                      Developer note (only visible while developing): put your video at
                      public/videos/tour.mp4 and set hasVideo to true in src/data/hotelData.ts.
                      This block is hidden on the live site until then.
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {openIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1E25]/95 p-4"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous photo"
            className="absolute left-3 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <figure className="max-h-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={PHOTOS[openIndex].src}
              alt={PHOTOS[openIndex].alt}
              className="max-h-[80vh] rounded-2xl object-contain"
            />
            <figcaption className="mt-3 text-center text-sm text-white/80">
              {PHOTOS[openIndex].caption}
            </figcaption>
          </figure>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next photo"
            className="absolute right-3 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
};
