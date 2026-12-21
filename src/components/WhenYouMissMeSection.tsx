import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CloudRain, Heart, MessageCircleHeart, ShieldCheck, Smile } from 'lucide-react';
import { whenYouMissMeMessages } from '../config/loveConfig';

const MOOD_ICONS: Record<string, React.FC<{ className?: string }>> = {
  'miss-me': Heart,
  sad: CloudRain,
  reassurance: ShieldCheck,
  smile: Smile,
};

export const WhenYouMissMeSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(whenYouMissMeMessages[0].id);
  const [hugSent, setHugSent] = useState(false);

  const activeMessage =
    whenYouMissMeMessages.find((m) => m.id === selectedId) ?? whenYouMissMeMessages[0];

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setHugSent(false);
  };

  return (
    <section
      id="miss-me"
      aria-labelledby="miss-me-heading"
      className="relative z-10 mx-auto max-w-5xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="mb-10 text-center"
      >
        <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.25em] text-[#b9755d] uppercase">
          <MessageCircleHeart className="h-3.5 w-3.5" aria-hidden="true" />
          Always One Tap Away
        </span>
        <h2
          id="miss-me-heading"
          className="font-serif-romantic mt-2 text-3xl font-semibold text-[#5c162e] sm:text-4xl"
        >
          When You Miss Me
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm text-[#6e3b4b] sm:text-base">
          Whenever you need a piece of my heart, tap whichever moment you are in right now.
        </p>
      </motion.div>

      {/* 4 Required interactive buttons */}
      <div
        role="tablist"
        aria-label="Choose a personal romantic message"
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
        {whenYouMissMeMessages.map((item) => {
          const isSelected = item.id === selectedId;
          const Icon = MOOD_ICONS[item.id] ?? Heart;
          return (
            <motion.button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`panel-${item.id}`}
              id={`tab-${item.id}`}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleSelect(item.id)}
              className={`flex cursor-pointer items-center justify-center gap-2.5 rounded-2xl border px-4 py-4 text-sm font-medium transition-all focus-visible:ring-2 focus-visible:ring-[#9e3053] focus-visible:outline-none ${
                isSelected
                  ? 'border-[#e5b79c]/60 bg-gradient-to-r from-[#5c162e] to-[#7c223f] text-[#fff8f5] shadow-[0_12px_28px_-10px_rgba(92,22,46,0.55)]'
                  : 'border-[#d4967c]/35 bg-white/85 text-[#5c162e] hover:bg-[#fdf0ed]'
              }`}
            >
              <Icon
                className={`h-4 w-4 shrink-0 ${isSelected ? 'text-[#f3d7c3]' : 'text-[#b83b5e]'}`}
                aria-hidden="true"
              />
              <span>{item.label}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Revealed message card */}
      <div className="mt-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMessage.id}
            role="tabpanel"
            id={`panel-${activeMessage.id}`}
            aria-labelledby={`tab-${activeMessage.id}`}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="paper-card rose-gold-border relative overflow-hidden rounded-[2rem] p-7 sm:p-11"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -bottom-12 h-44 w-44 rounded-full bg-[#f8dce1]/50 blur-3xl"
            />
            <div className="relative">
              <p className="text-xs font-medium tracking-[0.2em] text-[#b9755d] uppercase">
                {activeMessage.label}
              </p>
              <h3 className="font-serif-romantic mt-1.5 text-2xl font-semibold text-[#5c162e] sm:text-3xl">
                {activeMessage.heading}
              </h3>

              <p className="font-script-romantic mt-5 text-2xl text-[#7c223f] sm:text-3xl">
                {activeMessage.greeting}
              </p>

              <div className="font-serif-romantic mt-4 space-y-4 text-lg leading-relaxed text-[#4a2030] sm:text-[1.18rem]">
                {activeMessage.message.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#d4967c]/25 pt-5">
                <p className="font-serif-romantic text-base font-medium italic text-[#7c223f]">
                  {activeMessage.closing}
                </p>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setHugSent(true)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all ${
                    hugSent
                      ? 'bg-[#f8dce1] text-[#7c223f]'
                      : 'border border-[#d4967c]/45 bg-white text-[#5c162e] hover:bg-[#fdf0ed]'
                  }`}
                >
                  <Heart
                    className={`h-3.5 w-3.5 ${
                      hugSent ? 'fill-[#b83b5e] text-[#b83b5e]' : 'text-[#b83b5e]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{hugSent ? 'Warm hug received ❤️' : 'Claim a virtual hug'}</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
