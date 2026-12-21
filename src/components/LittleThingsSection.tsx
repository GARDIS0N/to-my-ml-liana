import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlarmClock,
  Eye,
  EyeOff,
  Heart,
  Languages,
  Laugh,
  MapPin,
  Sparkles,
  Stethoscope,
  Utensils,
} from 'lucide-react';
import { littleThings, type LittleThingItem } from '../config/loveConfig';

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

export const LittleThingsSection: React.FC = () => {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({ '01': true });

  const revealedCount = Object.values(revealed).filter(Boolean).length;
  const allRevealed = revealedCount === littleThings.length;

  const toggleCard = (num: string) => {
    setRevealed((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  const handleToggleAll = () => {
    if (allRevealed) {
      setRevealed({});
    } else {
      const next: Record<string, boolean> = {};
      littleThings.forEach((item) => {
        next[item.number] = true;
      });
      setRevealed(next);
    }
  };

  return (
    <section
      id="little-things"
      aria-labelledby="little-things-heading"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-22"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75 }}
        className="mb-10 text-center"
      >
        <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.25em] text-[#b9755d] uppercase">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          Chapter Four
        </span>
        <h2
          id="little-things-heading"
          className="font-serif-romantic mt-2 text-3xl font-semibold text-[#5c162e] sm:text-5xl"
        >
          Little Things That Make Us Special
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-[#6e3b4b] sm:text-base">
          Our inside jokes, our languages, our late-night texts — tap each card to open the little
          things only we understand.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <span className="rounded-full border border-[#d4967c]/35 bg-white/85 px-4 py-1.5 text-xs font-medium text-[#7c223f]">
            {revealedCount} of {littleThings.length} opened
          </span>
          <button
            type="button"
            onClick={handleToggleAll}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#5c162e] px-4 py-1.5 text-xs font-medium text-white shadow-sm transition-colors hover:bg-[#7c223f] focus-visible:ring-2 focus-visible:ring-[#9e3053] focus-visible:outline-none"
          >
            {allRevealed ? (
              <>
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Seal Cards</span>
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open All 8</span>
              </>
            )}
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {littleThings.map((item, idx) => {
          const isOpen = Boolean(revealed[item.number]);
          const IconComponent = ICON_MAP[item.icon];

          return (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: (idx % 4) * 0.06 }}
            >
              <button
                type="button"
                onClick={() => toggleCard(item.number)}
                aria-expanded={isOpen}
                className={`group relative flex min-h-[240px] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-3xl p-5 text-left transition-all duration-300 focus-visible:ring-2 focus-visible:ring-[#9e3053] focus-visible:ring-offset-2 focus-visible:outline-none ${
                  isOpen
                    ? 'paper-card rose-gold-border shadow-md'
                    : 'burgundy-velvet border border-[#e5b79c]/30 text-[#fff8f5] shadow-[0_14px_30px_-14px_rgba(58,16,32,0.5)] hover:-translate-y-1'
                }`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {!isOpen ? (
                    <motion.div
                      key="sealed"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.2 }}
                      className="flex h-full flex-1 flex-col items-center justify-center py-4 text-center"
                    >
                      <span className="font-serif-romantic text-xs tracking-[0.25em] text-[#f3d7c3]/80 uppercase">
                        Memory {item.number}
                      </span>
                      <div className="my-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#f3d7c3]/35 bg-white/10 transition-transform duration-300 group-hover:scale-110">
                        <IconComponent className="h-5 w-5 text-[#f7c9d4]" aria-hidden="true" />
                      </div>
                      <p className="font-serif-romantic text-lg font-medium text-[#fff8f5]">
                        {item.title}
                      </p>
                      <span className="mt-2 text-[11px] font-medium tracking-wider text-[#f3d7c3]/80">
                        Tap to open
                      </span>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="open"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="flex h-full flex-1 flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-serif-romantic text-sm font-semibold tracking-widest text-[#b9755d]">
                            {item.number}
                          </span>
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f8dce1]/75 text-[#7c223f]">
                            <IconComponent className="h-4 w-4" aria-hidden="true" />
                          </span>
                        </div>
                        <h3 className="font-serif-romantic mt-3 text-xl font-semibold text-[#5c162e]">
                          {item.title}
                        </h3>
                        <p className="text-[11px] font-medium text-[#b9755d]">{item.subtitle}</p>
                        <p className="mt-2.5 text-xs leading-relaxed text-[#5a2f3d] sm:text-[13px]">
                          {item.message}
                        </p>
                      </div>

                      <p className="mt-3 border-t border-[#d4967c]/25 pt-2.5 font-serif-romantic text-sm italic text-[#7c223f]">
                        {item.quote}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
