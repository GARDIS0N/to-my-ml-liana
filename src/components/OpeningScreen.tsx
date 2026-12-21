import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Volume2 } from 'lucide-react';
import { AmbientBackdrop } from './AmbientBackdrop';

interface OpeningScreenProps {
  onOpen: () => void;
}

export const OpeningScreen: React.FC<OpeningScreenProps> = ({ onOpen }) => {
  return (
    <motion.div
      key="opening-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } }}
      className="burgundy-velvet relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-6 py-10 text-center text-[#fff7f3]"
    >
      <AmbientBackdrop variant="dark" />

      {/* Warm romantic radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#b83b5e]/22 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#e5b79c]/15 blur-[100px]"
      />

      <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center">
        {/* Top crest */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#e5b79c]/35 bg-white/5 px-4 py-1.5 text-[11px] tracking-[0.24em] text-[#f3d7c3] uppercase backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#e5b79c]" aria-hidden="true" />
          <span>Our Story ❤️</span>
        </motion.div>

        {/* Framed real couple portrait medallion */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.22 }}
          className="relative mb-6"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-2 rounded-full bg-gradient-to-tr from-[#e5b79c]/50 via-[#d86a8a]/40 to-[#f3d7c3]/50 blur-md"
          />
          <div className="relative h-32 w-32 overflow-hidden rounded-full border-2 border-[#f3d7c3]/75 shadow-[0_14px_40px_rgba(0,0,0,0.45)] sm:h-36 sm:w-36">
            <img
              src={`${import.meta.env.BASE_URL}photos/photo-2.jpg`}
              alt="Gardison and Liana smiling together"
              className="h-full w-full object-cover object-top"
            />
          </div>
          <span className="absolute -right-1 -bottom-1 flex h-9 w-9 items-center justify-center rounded-full border border-[#f3d7c3]/60 bg-gradient-to-br from-[#b83b5e] to-[#7c223f] shadow-lg">
            <Heart className="h-4 w-4 fill-[#fff8f5] text-[#fff8f5]" aria-hidden="true" />
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.38 }}
          className="font-serif-romantic text-4xl font-semibold tracking-wide text-[#fff8f5] sm:text-6xl"
        >
          To My ML, Liana <span aria-label="heart">❤️</span>
        </motion.h1>

        {/* Decorative rose-gold divider */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="my-5 flex items-center gap-3"
          aria-hidden="true"
        >
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#e5b79c]/70" />
          <span className="font-script-romantic text-2xl text-[#f3d7c3]">Gardison &amp; Liana</span>
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#e5b79c]/70" />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.7 }}
          className="max-w-md text-base leading-relaxed font-light text-[#f8e4e8]/90 sm:text-lg"
        >
          From Freshers&apos; Night to Mukuyu kwa tuktuk, from &ldquo;friends like friends&rdquo; to
          calling you my ML — I built this little world so you can always see how much you mean to
          me.
        </motion.p>

        {/* Animated CTA button */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.9 }}
          className="mt-8"
        >
          <motion.button
            type="button"
            onClick={onOpen}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="group relative inline-flex cursor-pointer items-center gap-3 overflow-hidden rounded-full border border-[#f3d7c3]/55 bg-gradient-to-r from-[#b83b5e] via-[#9e3053] to-[#b9755d] px-9 py-4 text-base font-medium tracking-wide text-white shadow-[0_14px_38px_rgba(184,59,94,0.45)] transition-shadow hover:shadow-[0_18px_48px_rgba(232,140,165,0.55)] focus-visible:ring-2 focus-visible:ring-[#f3d7c3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#3a1020] focus-visible:outline-none sm:text-lg"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-1000 group-hover:translate-x-full"
            />
            <span className="relative">Open Our Story ❤️</span>
          </motion.button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-5 flex items-center gap-1.5 text-xs text-[#f3d7c3]/75"
        >
          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Our song — “Love Somebody” by Rotimi (tap play once inside)</span>
        </motion.p>
      </div>
    </motion.div>
  );
};
