import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Compass, HeartHandshake, Sparkles } from 'lucide-react';
import { ourDreams } from '../../config/loveConfig';

interface DreamsSceneProps {
  onNext: () => void;
}

export const DreamsScene: React.FC<DreamsSceneProps> = ({ onNext }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeDream = ourDreams[activeIdx];

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center px-4 py-2 sm:px-6">
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center">
        <div className="mb-4 text-center">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.22em] text-[#b9755d] uppercase">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Looking Ahead Together</span>
          </span>
          <h2 className="font-serif-romantic mt-0.5 text-2xl font-semibold text-[#5c162e] sm:text-4xl">
            Our Dreams &amp; Future
          </h2>
        </div>

        {/* 4 Dream selector pills */}
        <div
          role="tablist"
          aria-label="Our shared dreams"
          className="mb-4 grid w-full grid-cols-2 gap-2 sm:grid-cols-4"
        >
          {ourDreams.map((dream, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={dream.title}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIdx(idx)}
                className={`cursor-pointer rounded-2xl border px-3 py-2.5 text-left transition-all focus-visible:ring-2 focus-visible:ring-[#9e3053] focus-visible:outline-none ${
                  isSelected
                    ? 'border-[#e5b79c]/70 bg-gradient-to-br from-[#5c162e] to-[#7c223f] text-white shadow-md'
                    : 'border-[#d4967c]/35 bg-white/85 text-[#5c162e] hover:bg-[#fdf0ed]'
                }`}
              >
                <span
                  className={`block text-[10px] font-semibold tracking-widest uppercase ${
                    isSelected ? 'text-[#f3d7c3]' : 'text-[#b9755d]'
                  }`}
                >
                  Dream 0{idx + 1}
                </span>
                <span className="mt-0.5 line-clamp-1 block text-xs font-medium">
                  {dream.subtitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Dream Detail Card */}
        <div className="w-full">
          <AnimatePresence mode="wait">
            <motion.article
              key={activeDream.title}
              role="tabpanel"
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="paper-card rose-gold-border relative overflow-hidden rounded-[1.8rem] p-6 sm:p-8"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7c223f] to-[#b9755d] text-white shadow-sm">
                  <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="flex items-center gap-1 text-[11px] font-semibold tracking-wider text-[#b9755d] uppercase">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    <span>{activeDream.subtitle}</span>
                  </p>
                  <h3 className="font-serif-romantic text-2xl font-semibold text-[#5c162e] sm:text-3xl">
                    {activeDream.title}
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#5a2f3d] sm:text-base">
                {activeDream.body}
              </p>

              {activeDream.quote && (
                <blockquote className="mt-4 rounded-2xl border-l-2 border-[#b83b5e]/60 bg-[#fdf0ed]/90 px-4 py-2.5 font-serif-romantic text-base italic text-[#7c223f]">
                  {activeDream.quote}
                </blockquote>
              )}
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Grand Finale CTA */}
        <motion.button
          type="button"
          onClick={onNext}
          whileHover={{ scale: 1.03, y: -1 }}
          whileTap={{ scale: 0.97 }}
          className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#5c162e] via-[#8f2948] to-[#b9755d] px-7 py-3 text-sm font-medium text-white shadow-[0_14px_32px_-8px_rgba(92,22,46,0.55)] focus-visible:ring-2 focus-visible:ring-[#9e3053] focus-visible:outline-none"
        >
          <span>Open The Grand Finale ✨</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </motion.button>
      </div>
    </div>
  );
};
