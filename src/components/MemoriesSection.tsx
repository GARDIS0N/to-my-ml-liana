import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, Expand, Heart, X } from 'lucide-react';
import { realPhotographs } from '../config/loveConfig';

export const MemoriesSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activePhoto = activeIndex !== null ? realPhotographs[activeIndex] : null;

  const showPrev = () => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev - 1 + realPhotographs.length) % realPhotographs.length
    );
  };

  const showNext = () => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev + 1) % realPhotographs.length
    );
  };

  return (
    <section
      id="memories"
      aria-labelledby="memories-heading"
      className="relative mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-22"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75 }}
        className="relative z-10 mb-12 text-center"
      >
        <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.25em] text-[#b9755d] uppercase">
          <Camera className="h-3.5 w-3.5" aria-hidden="true" />
          Chapter Three
        </span>
        <h2
          id="memories-heading"
          className="font-serif-romantic mt-2 text-3xl font-semibold text-[#5c162e] sm:text-5xl"
        >
          Our Beautiful Memories
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-[#6e3b4b] sm:text-base">
          Three real frames from our sunlit morning together on December 5, 2026 — tap any
          photograph to view it up close.
        </p>
      </motion.div>

      <div className="relative z-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {realPhotographs.map((photo, index) => (
          <motion.article
            key={photo.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="paper-card rose-gold-border group flex flex-col overflow-hidden rounded-[2rem] p-3.5 transition-transform duration-300 hover:-translate-y-1"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`View full size: ${photo.title}`}
              className="relative aspect-[3/4] w-full cursor-zoom-in overflow-hidden rounded-[1.4rem] bg-[#f8e8de] focus-visible:ring-2 focus-visible:ring-[#9e3053] focus-visible:outline-none"
            >
              <img
                src={photo.imageUrl}
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-[#3a1020]/75 px-3 py-1 text-[11px] font-medium text-[#fff8f5] backdrop-blur-sm">
                <Expand className="h-3 w-3" aria-hidden="true" />
                <span>Tap to zoom</span>
              </span>
            </button>

            <div className="flex flex-1 flex-col justify-between px-2 pt-4 pb-2">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold tracking-wider text-[#b9755d] uppercase">
                    {photo.dateLabel}
                  </span>
                  <Heart
                    className="h-3.5 w-3.5 fill-[#c96f88] text-[#c96f88]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-serif-romantic mt-1 text-2xl font-semibold text-[#5c162e]">
                  {photo.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5a2f3d]">{photo.caption}</p>
              </div>

              <p className="mt-4 border-t border-[#d4967c]/25 pt-3 font-serif-romantic text-base italic text-[#7c223f]">
                {photo.quote}
              </p>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#240812]/90 p-3 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            <motion.div
              key={activePhoto.id}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-[#fffaf7] p-3 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close photograph preview"
                className="absolute top-5 right-5 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#3a1020]/80 text-white hover:bg-[#5c162e]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative flex items-center justify-center overflow-hidden rounded-2xl bg-[#240812]">
                <img
                  src={activePhoto.imageUrl}
                  alt={activePhoto.alt}
                  className="max-h-[68dvh] w-full object-contain"
                />

                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photograph"
                  className="absolute left-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#3a1020]/75 text-white backdrop-blur-sm hover:bg-[#5c162e]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photograph"
                  className="absolute right-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#3a1020]/75 text-white backdrop-blur-sm hover:bg-[#5c162e]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="px-3 pt-4 pb-2 text-center">
                <span className="text-[11px] font-semibold tracking-widest text-[#b9755d] uppercase">
                  {activePhoto.dateLabel} • {(activeIndex ?? 0) + 1} / {realPhotographs.length}
                </span>
                <h3 className="font-serif-romantic mt-0.5 text-2xl font-semibold text-[#5c162e]">
                  {activePhoto.title}
                </h3>
                <p className="mt-1 text-sm text-[#5a2f3d]">{activePhoto.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
