import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, Sparkles, Volume2 } from 'lucide-react';

interface WelcomeSceneProps {
  onNext: () => void;
}

export const WelcomeScene: React.FC<WelcomeSceneProps> = ({ onNext }) => {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center px-5 py-4 text-center text-[#fff8f5]">
      {/* Warm romantic radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#b83b5e]/25 blur-[110px]"
      />

      <div className="relative z-10 mx-auto flex max-w-lg flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#e5b79c]/35 bg-white/8 px-4 py-1.5 text-[11px] tracking-[0.24em] text-[#f3d7c3] uppercase backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#e5b79c]" aria-hidden="true" />
          <span>Just For My ML</span>
        </motion.div>

        {/* Glowing heart seal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-[#f3d7c3]/45 bg-gradient-to-br from-[#9e3053]/55 to-[#3a1020]/85 shadow-[0_0_50px_rgba(232,140,165,0.35)] backdrop-blur-md"
        >
          <Heart
            className="animate-pulse-glow h-10 w-10 fill-[#f29cb4] text-[#f8dce1]"
            aria-hidden="true"
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.32 }}
          className="font-serif-romantic text-4xl leading-tight font-semibold tracking-wide text-[#fff8f5] sm:text-5xl"
        >
          Hey ML... Are You Ready for Something Special?
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.48 }}
          className="my-5 flex items-center gap-3"
          aria-hidden="true"
        >
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#e5b79c]/70" />
          <span className="font-script-romantic text-2xl text-[#f3d7c3]">To Liana ❤️</span>
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#e5b79c]/70" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.6 }}
          className="max-w-md text-sm leading-relaxed font-light text-[#f8e4e8]/90 sm:text-base"
        >
          I hid six little surprises for you here — pieces of our story, our photos, and everything
          my heart wants you to remember. Open them one by one.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.78 }}
          className="mt-8"
        >
          <motion.button
            type="button"
            onClick={onNext}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="group relative inline-flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-full border border-[#f3d7c3]/55 bg-gradient-to-r from-[#b83b5e] via-[#9e3053] to-[#b9755d] px-8 py-4 text-base font-medium tracking-wide text-white shadow-[0_14px_38px_rgba(184,59,94,0.45)] transition-shadow hover:shadow-[0_18px_48px_rgba(232,140,165,0.55)] focus-visible:ring-2 focus-visible:ring-[#f3d7c3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#3a1020] focus-visible:outline-none"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-1000 group-hover:translate-x-full"
            />
            <span className="relative">Open First Surprise ❤️</span>
            <ArrowRight className="relative h-4 w-4 transition-transform group-hover:translate-x-1" />
          </motion.button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 1.05 }}
          className="mt-5 flex items-center gap-1.5 text-xs text-[#f3d7c3]/75"
        >
          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Tap &ldquo;Our Song&rdquo; above anytime to play Rotimi — Love Somebody</span>
        </motion.p>
      </div>
    </div>
  );
};
