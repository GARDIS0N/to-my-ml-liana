import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlarmClock,
  ArrowRight,
  Heart,
  Languages,
  Laugh,
  MapPin,
  Sparkles,
  Stethoscope,
  Utensils,
} from 'lucide-react';
import { littleThings, type LittleThingItem } from '../../config/loveConfig';

interface ReasonsSceneProps {
  onNext: () => void;
}

const ICON_MAP: Record<LittleThingItem['icon'], React.FC<{ className?: string }>> = {
  heart: Heart,
  stethoscope: Stethoscope,
  languages: Languages,
  mappin: MapPin,
  alarm: AlarmClock,
  utensils: Utensils,
  sparkles: Sparkles,
  laugh: Laugh,
};

export const ReasonsScene: React.FC<ReasonsSceneProps> = ({ onNext }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [seenIndices, setSeenIndices] = useState<Set<number>>(() => new Set([0]));

  const current = littleThings[selectedIdx];
  const IconComponent = ICON_MAP[current.icon];

  const handleSelect = (idx: number) => {
    setSelectedIdx(idx);
    setSeenIndices((prev) => new Set(prev).add(idx));
  };

  const handleRevealNext = () => {
    const next = (selectedIdx + 1) % littleThings.length;
    handleSelect(next);
  };

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center px-4 py-2 sm:px-6">
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center">
        <div className="mb-3 text-center">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.22em] text-[#b9755d] uppercase">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reasons I Adore You • {seenIndices.size} of {littleThings.length} opened</span>
          </span>
          <h2 className="font-serif-romantic mt-0.5 text-2xl font-semibold text-[#5c162e] sm:text-4xl">
            Little Things That Make You My ML
          </h2>
        </div>

        {/* Interactive numbered heart pills */}
        <div
          role="tablist"
          aria-label="Reasons I adore you"
          className="mb-4 flex flex-wrap items-center justify-center gap-2"
        >
          {littleThings.map((item, idx) => {
            const isActive = idx === selectedIdx;
            const isSeen = seenIndices.has(idx);
            return (
              <button
                key={item.number}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelect(idx)}
                className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border text-xs font-semibold transition-all focus-visible:ring-2 focus-visible:ring-[#9e3053] focus-visible:outline-none sm:h-10 sm:w-10 ${
                  isActive
                    ? 'scale-110 border-[#e5b79c] bg-gradient-to-br from-[#7c223f] to-[#b9755d] text-white shadow-md'
                    : isSeen
                      ? 'border-[#d4967c]/50 bg-[#f8dce1]/80 text-[#5c162e] hover:bg-[#f8dce1]'
                      : 'border-[#d4967c]/35 bg-white/85 text-[#8c5a67] hover:bg-[#fdf0ed]'
                }`}
              >
                {item.number}
              </button>
            );
          })}
        </div>

        {/* Spotlight Revealed Card */}
        <div className="w-full">
          <AnimatePresence mode="wait">
            <motion.article
              key={current.number}
              role="tabpanel"
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.97 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="paper-card rose-gold-border relative overflow-hidden rounded-[1.8rem] p-6 text-center sm:p-8"
            >
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7c223f] to-[#b9755d] text-white shadow-sm">
                <IconComponent className="h-5 w-5" aria-hidden="true" />
              </div>

              <span className="text-[11px] font-semibold tracking-[0.2em] text-[#b9755d] uppercase">
                Reason {current.number} • {current.subtitle}
              </span>

              <h3 className="font-serif-romantic mt-1.5 text-2xl font-semibold text-[#5c162e] sm:text-3xl">
                {current.title}
              </h3>

              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#5a2f3d] sm:text-base">
                {current.message}
              </p>

              <blockquote className="mx-auto mt-4 max-w-md rounded-2xl border border-[#d4967c]/25 bg-[#fdf0ed]/90 px-4 py-2.5 font-serif-romantic text-base italic text-[#7c223f]">
                {current.quote}
              </blockquote>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Action buttons */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleRevealNext}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#d4967c]/50 bg-white/90 px-5 py-2.5 text-xs font-medium text-[#5c162e] shadow-sm transition-colors hover:bg-[#fdf0ed]"
          >
            <Heart className="h-3.5 w-3.5 fill-[#c96f88] text-[#c96f88]" aria-hidden="true" />
            <span>Reveal Another Reason</span>
          </button>

          <motion.button
            type="button"
            onClick={onNext}
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#5c162e] to-[#9e3053] px-6 py-2.5 text-sm font-medium text-white shadow-[0_12px_28px_-8px_rgba(92,22,46,0.5)]"
          >
            <span>Next Surprise: Our Dreams</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        </div>
      </div>
    </div>
  );
};
