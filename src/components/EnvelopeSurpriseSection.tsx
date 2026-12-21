import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Heart, MailOpen, Sparkles } from 'lucide-react';

export const EnvelopeSurpriseSection: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      id="surprise"
      aria-labelledby="surprise-heading"
      className="relative z-10 mx-auto max-w-4xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-22"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75 }}
        className="mb-10 text-center"
      >
        <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.25em] text-[#b9755d] uppercase">
          <Gift className="h-3.5 w-3.5" aria-hidden="true" />
          Final Chapter
        </span>
        <h2
          id="surprise-heading"
          className="font-serif-romantic mt-2 text-3xl font-semibold text-[#5c162e] sm:text-5xl"
        >
          A Surprise Final Message
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-[#6e3b4b] sm:text-base">
          I sealed one last note inside this envelope just for you, Liana. Tap the wax seal to open
          it.
        </p>
      </motion.div>

      <div className="mx-auto flex max-w-xl flex-col items-center">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.button
              key="closed-envelope"
              type="button"
              onClick={() => setIsOpen(true)}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -14 }}
              transition={{ duration: 0.45 }}
              aria-label="Open the sealed surprise love letter"
              className="group relative aspect-[16/10] w-full max-w-md cursor-pointer overflow-hidden rounded-3xl border border-[#e5b79c]/45 bg-gradient-to-br from-[#6d1f3a] via-[#511328] to-[#340b19] shadow-[0_26px_60px_-18px_rgba(58,16,32,0.55)] focus-visible:ring-2 focus-visible:ring-[#9e3053] focus-visible:ring-offset-4 focus-visible:outline-none"
            >
              <svg
                viewBox="0 0 400 250"
                className="pointer-events-none absolute inset-0 h-full w-full"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <polygon
                  points="0,250 200,125 400,250"
                  fill="rgba(255,248,245,0.06)"
                  stroke="rgba(229,183,156,0.28)"
                  strokeWidth="1.2"
                />
                <polygon
                  points="0,0 200,145 400,0"
                  fill="rgba(184,59,94,0.28)"
                  stroke="rgba(229,183,156,0.45)"
                  strokeWidth="1.5"
                />
              </svg>

              <div className="relative z-10 flex h-full flex-col items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.06, 1] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex h-20 w-20 flex-col items-center justify-center rounded-full border-2 border-[#f3d7c3]/70 bg-gradient-to-br from-[#d4967c] via-[#b83b5e] to-[#7c223f] shadow-[0_0_32px_rgba(243,215,195,0.45)] transition-transform group-hover:scale-110"
                >
                  <span className="font-script-romantic text-2xl leading-none text-[#fff8f5]">
                    ML
                  </span>
                  <Heart
                    className="mt-0.5 h-3.5 w-3.5 fill-[#fff8f5] text-[#fff8f5]"
                    aria-hidden="true"
                  />
                </motion.div>

                <span className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#f3d7c3]/30 bg-black/25 px-4 py-1.5 text-xs font-medium tracking-wider text-[#f8e4e8] backdrop-blur-sm">
                  <Sparkles className="h-3.5 w-3.5 text-[#f3d7c3]" aria-hidden="true" />
                  <span>Tap to open your final surprise</span>
                </span>
              </div>
            </motion.button>
          ) : (
            <motion.div
              key="opened-letter"
              initial={{ opacity: 0, y: 36, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="paper-card rose-gold-border relative w-full overflow-hidden rounded-[2rem] p-7 text-center sm:p-12"
            >
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#f8dce1] to-[#f3d7c3] text-[#7c223f] shadow-inner">
                <MailOpen className="h-6 w-6" aria-hidden="true" />
              </div>

              <span className="text-xs font-medium tracking-[0.22em] text-[#b9755d] uppercase">
                From Gardison to My ML
              </span>

              <div className="font-serif-romantic mt-6 space-y-5 text-xl leading-relaxed font-medium text-[#5c162e] sm:text-2xl">
                <p>
                  To the world, you may be Elizabeth. To those close to you, you&apos;re Liana. But
                  to me, you&apos;ll always be my ML. 🥰❤️
                </p>
                <p className="text-lg font-normal text-[#4a2030] sm:text-xl">
                  Thank you for being part of my life. Never doubt that you are loved, appreciated
                  and special to me. I can&apos;t wait to see you again in January and make so many
                  more memories together.
                </p>
                <p className="text-lg font-semibold italic text-[#7c223f] sm:text-xl">
                  Achamin akinye, Liana — now and forever. 🌹❤️
                </p>
              </div>

              <div className="mt-8 flex flex-col items-center gap-4 border-t border-[#d4967c]/25 pt-6">
                <span className="font-script-romantic text-3xl text-[#7c223f]">
                  Always yours, Gardison (ML) ❤️
                </span>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="cursor-pointer rounded-full border border-[#d4967c]/45 bg-white/85 px-4 py-1.5 text-xs font-medium text-[#7c223f] transition-colors hover:bg-[#fdf0ed]"
                >
                  Fold back into envelope
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
