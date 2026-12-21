import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Heart } from 'lucide-react';

export const FinalHeartScreen: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      aria-label="Closing romantic message"
      className="burgundy-velvet relative z-10 mt-10 overflow-hidden px-6 py-24 text-center text-[#fff8f5] sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d86a8a]/25 blur-[110px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85 }}
        className="relative z-10 mx-auto flex max-w-xl flex-col items-center"
      >
        {/* Layered animated glowing heart */}
        <div className="relative mb-8 flex h-36 w-36 items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.28, 1], opacity: [0.35, 0.08, 0.35] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-full border border-[#f3d7c3]/40 bg-[#d86a8a]/20"
            aria-hidden="true"
          />
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.55, 0.25, 0.55] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.25 }}
            className="absolute inset-4 rounded-full border border-[#f3d7c3]/50 bg-[#b83b5e]/30"
            aria-hidden="true"
          />
          <motion.div
            animate={{ scale: [1, 1.12, 1, 1.08, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#f29cb4] via-[#c84369] to-[#7c223f] shadow-[0_0_45px_rgba(242,156,180,0.65)]"
          >
            <Heart className="h-10 w-10 fill-[#fff8f5] text-[#fff8f5]" aria-hidden="true" />
          </motion.div>
        </div>

        <p className="font-script-romantic text-4xl text-[#f3d7c3] sm:text-5xl">
          Our Story Continues...
        </p>

        <p className="font-serif-romantic mt-4 max-w-md text-lg text-[#f8e4e8]/90 sm:text-xl">
          To my ML, Liana — thank you for making life so beautiful. Sweet pillows &amp; endless
          love, always. ❤️
        </p>

        <button
          type="button"
          onClick={scrollToTop}
          className="mt-10 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#f3d7c3]/40 bg-white/10 px-6 py-2.5 text-xs font-medium tracking-wider text-[#fff8f5] uppercase backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-[#f3d7c3] focus-visible:outline-none"
        >
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to the Beginning</span>
        </button>
      </motion.div>
    </footer>
  );
};
