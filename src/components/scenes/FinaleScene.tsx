import React from 'react';
import { motion } from 'framer-motion';
import { Heart, RotateCcw, Sparkles } from 'lucide-react';

interface FinaleSceneProps {
  onCelebrate: () => void;
  onReplay: () => void;
}

export const FinaleScene: React.FC<FinaleSceneProps> = ({ onCelebrate, onReplay }) => {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center px-5 py-4 text-center text-[#fff8f5]">
      {/* Radiant velvet aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d86a8a]/25 blur-[120px]"
      />

      <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center">
        {/* Couple portrait + beating heart crest */}
        <motion.div
          initial={{ opacity: 0, scale: 0.82 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative mb-5"
        >
          <motion.div
            animate={{ scale: [1, 1.14, 1], opacity: [0.45, 0.15, 0.45] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
            className="absolute -inset-3 rounded-full border border-[#f3d7c3]/45 bg-[#d86a8a]/20"
          />
          <div className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-[#f3d7c3]/80 shadow-[0_14px_45px_rgba(0,0,0,0.45)] sm:h-32 sm:w-32">
            <img
              src={`${import.meta.env.BASE_URL}photos/photo-2.jpg`}
              alt="Gardison and Liana smiling together"
              className="h-full w-full object-cover object-top"
            />
          </div>
          <motion.span
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -right-1 -bottom-1 flex h-9 w-9 items-center justify-center rounded-full border border-[#f3d7c3]/70 bg-gradient-to-br from-[#f29cb4] via-[#c84369] to-[#7c223f] shadow-lg"
          >
            <Heart className="h-4 w-4 fill-white text-white" aria-hidden="true" />
          </motion.span>
        </motion.div>

        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-[11px] font-medium tracking-[0.26em] text-[#f3d7c3] uppercase"
        >
          The Grand Finale
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.28 }}
          className="font-serif-romantic mt-2 text-2xl leading-snug font-semibold text-[#fff8f5] sm:text-4xl"
        >
          To the world, you may be Elizabeth. To those close to you, you&apos;re Liana. But to me,
          you&apos;ll always be my ML. 🥰❤️
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.45 }}
          className="mt-4 max-w-md text-sm leading-relaxed text-[#f8e4e8]/90 sm:text-base"
        >
          Thank you for being part of my life. Never doubt that you are loved, appreciated and
          special to me. I can&apos;t wait to see you in January and make the whole new year ours.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-script-romantic mt-4 text-3xl text-[#f3d7c3] sm:text-4xl"
        >
          Achamin akinye, now and forever ❤️
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.78 }}
          className="mt-7 flex flex-wrap items-center justify-center gap-3"
        >
          <motion.button
            type="button"
            onClick={onCelebrate}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#f3d7c3]/60 bg-gradient-to-r from-[#b83b5e] to-[#b9755d] px-6 py-2.5 text-xs font-medium text-white shadow-lg focus-visible:ring-2 focus-visible:ring-[#f3d7c3] focus-visible:outline-none sm:text-sm"
          >
            <Sparkles className="h-4 w-4 text-[#f3d7c3]" aria-hidden="true" />
            <span>Send Love Confetti ✨</span>
          </motion.button>

          <button
            type="button"
            onClick={onReplay}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#f3d7c3]/35 bg-white/10 px-5 py-2.5 text-xs font-medium text-[#fff8f5] backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-[#f3d7c3] focus-visible:outline-none sm:text-sm"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Replay Surprises</span>
          </button>
        </motion.div>
      </div>
    </div>
  );
};
