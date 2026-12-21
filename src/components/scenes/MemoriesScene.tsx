import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Camera, ChevronLeft, ChevronRight, Expand, Heart, X } from 'lucide-react';
import { realPhotographs } from '../../config/loveConfig';

interface MemoriesSceneProps {
  onNext: () => void;
}

export const MemoriesScene: React.FC<MemoriesSceneProps> = ({ onNext }) => {
  const [photoIndex, setPhotoIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const current = realPhotographs[photoIndex];
  const isLastPhoto = photoIndex === realPhotographs.length - 1;

  const handlePrevPhoto = () => {
    setPhotoIndex((prev) => (prev - 1 + realPhotographs.length) % realPhotographs.length);
  };

  const handleNextPhoto = () => {
    setPhotoIndex((prev) => (prev + 1) % realPhotographs.length);
  };

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center px-4 py-2 sm:px-6">
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center">
        {/* Compact header */}
        <div className="mb-3 text-center">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.22em] text-[#b9755d] uppercase">
            <Camera className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              Our Memories • Photo {photoIndex + 1} of {realPhotographs.length}
            </span>
          </span>
          <h2 className="font-serif-romantic mt-0.5 text-2xl font-semibold text-[#5c162e] sm:text-4xl">
            Moments Captured With You
          </h2>
        </div>

        {/* Single-memory spotlight card (side-by-side on desktop, compact stack on mobile) */}
        <div className="relative w-full">
          <AnimatePresence mode="wait">
            <motion.article
              key={current.id}
              initial={{ opacity: 0, x: 24, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -24, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="paper-card rose-gold-border grid grid-cols-1 items-center gap-4 overflow-hidden rounded-[1.8rem] p-3.5 sm:grid-cols-12 sm:gap-6 sm:p-5"
            >
              {/* Photo */}
              <div className="sm:col-span-5">
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`Zoom photograph: ${current.title}`}
                  className="group relative mx-auto block aspect-[3/4] max-h-[38dvh] w-auto overflow-hidden rounded-2xl bg-[#f8e8de] shadow-sm sm:max-h-[48dvh] sm:w-full"
                >
                  <img
                    src={current.imageUrl}
                    alt={current.alt}
                    className="h-full w-full cursor-zoom-in object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-[#3a1020]/75 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-sm">
                    <Expand className="h-3 w-3" aria-hidden="true" />
                    <span>Zoom</span>
                  </span>
                </button>
              </div>

              {/* Verified caption & quote */}
              <div className="flex flex-col justify-between px-1 text-center sm:col-span-7 sm:text-left">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f8dce1]/75 px-3 py-0.5 text-[11px] font-semibold tracking-wider text-[#7c223f] uppercase">
                    <Heart className="h-3 w-3 fill-[#b83b5e] text-[#b83b5e]" aria-hidden="true" />
                    <span>{current.dateLabel}</span>
                  </span>

                  <h3 className="font-serif-romantic mt-2.5 text-2xl font-semibold text-[#5c162e] sm:text-3xl">
                    {current.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-[#5a2f3d] sm:text-sm">
                    {current.caption}
                  </p>

                  <blockquote className="mt-3.5 rounded-2xl border-l-2 border-[#b83b5e]/60 bg-[#fdf0ed]/90 px-3.5 py-2 text-left font-serif-romantic text-base italic text-[#7c223f]">
                    {current.quote}
                  </blockquote>
                </div>

                {/* Photo switcher controls */}
                <div className="mt-4 flex items-center justify-center gap-3 sm:justify-start">
                  <button
                    type="button"
                    onClick={handlePrevPhoto}
                    aria-label="Previous memory photo"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#d4967c]/45 bg-white text-[#5c162e] hover:bg-[#fdf0ed]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  <div className="flex items-center gap-1.5">
                    {realPhotographs.map((p, idx) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPhotoIndex(idx)}
                        aria-label={`View memory ${idx + 1}: ${p.title}`}
                        className={`h-2 rounded-full transition-all ${
                          idx === photoIndex
                            ? 'w-6 bg-[#7c223f]'
                            : 'w-2 cursor-pointer bg-[#d4967c]/45 hover:bg-[#9e3053]/70'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleNextPhoto}
                    aria-label="Next memory photo"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#d4967c]/45 bg-white text-[#5c162e] hover:bg-[#fdf0ed]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Scene progression CTA */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          {!isLastPhoto ? (
            <>
              <motion.button
                type="button"
                onClick={handleNextPhoto}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#5c162e] to-[#9e3053] px-7 py-3 text-sm font-medium text-white shadow-md"
              >
                <span>Reveal Photo {photoIndex + 2} of 3</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>
              <button
                type="button"
                onClick={onNext}
                className="cursor-pointer rounded-full border border-[#d4967c]/45 bg-white/80 px-4 py-3 text-xs font-medium text-[#7c223f] hover:bg-[#fdf0ed]"
              >
                Next Surprise →
              </button>
            </>
          ) : (
            <motion.button
              type="button"
              onClick={onNext}
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#5c162e] to-[#9e3053] px-7 py-3 text-sm font-medium text-white shadow-[0_12px_28px_-8px_rgba(92,22,46,0.5)]"
            >
              <span>Next Surprise: Why I Adore You</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </motion.button>
          )}
        </div>
      </div>

      {/* Full-screen zoom lightbox rendered in portal above top header */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {lightboxOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setLightboxOpen(false)}
                className="fixed inset-0 z-50 flex items-center justify-center bg-[#240812]/90 p-4 backdrop-blur-md"
                role="dialog"
                aria-modal="true"
                aria-label={current.title}
              >
                <motion.div
                  initial={{ scale: 0.94, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.94, opacity: 0 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-h-[90dvh] max-w-xl overflow-hidden rounded-3xl bg-[#fffaf7] p-3 shadow-2xl"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(false)}
                    aria-label="Close photo preview"
                    className="absolute top-5 right-5 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#3a1020]/80 text-white hover:bg-[#5c162e]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <img
                    src={current.imageUrl}
                    alt={current.alt}
                    className="max-h-[75dvh] w-full rounded-2xl object-contain"
                  />
                  <p className="mt-2.5 text-center font-serif-romantic text-lg font-semibold text-[#5c162e]">
                    {current.title} • {current.dateLabel}
                  </p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
};
