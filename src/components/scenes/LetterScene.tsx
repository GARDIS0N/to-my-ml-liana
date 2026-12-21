import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Heart, MailOpen, Sparkles } from 'lucide-react';

interface LetterSceneProps {
  onNext: () => void;
}

export const LetterScene: React.FC<LetterSceneProps> = ({ onNext }) => {
  const [envelopeOpen, setEnvelopeOpen] = useState(false);

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center px-4 py-2 sm:px-6">
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center">
        <AnimatePresence mode="wait">
          {!envelopeOpen ? (
            <motion.div
              key="sealed-stage"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -14 }}
              transition={{ duration: 0.45 }}
              className="flex w-full flex-col items-center text-center"
            >
              <span className="text-xs font-medium tracking-[0.25em] text-[#b9755d] uppercase">
                Surprise 01 • Sealed With Love
              </span>
              <h2 className="font-serif-romantic mt-1.5 text-3xl font-semibold text-[#5c162e] sm:text-4xl">
                A Letter For My ML
              </h2>
              <p className="mt-2 max-w-sm text-sm text-[#6e3b4b]">
                Before we look at our memories, tap the wax seal to open what I wrote for you.
              </p>

              {/* Tactile Animated Envelope */}
              <motion.button
                type="button"
                onClick={() => setEnvelopeOpen(true)}
                whileHover={{ scale: 1.03, y: -4 }}
                whileTap={{ scale: 0.97 }}
                aria-label="Open the sealed love letter envelope"
                className="group relative mt-7 aspect-[16/10] w-full max-w-md cursor-pointer overflow-hidden rounded-3xl border border-[#e5b79c]/50 bg-gradient-to-br from-[#6d1f3a] via-[#511328] to-[#340b19] shadow-[0_26px_60px_-18px_rgba(58,16,32,0.55)] focus-visible:ring-2 focus-visible:ring-[#9e3053] focus-visible:ring-offset-4 focus-visible:outline-none"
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
                    animate={{ scale: [1, 1.07, 1] }}
                    transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
                    className="flex h-20 w-20 flex-col items-center justify-center rounded-full border-2 border-[#f3d7c3]/75 bg-gradient-to-br from-[#d4967c] via-[#b83b5e] to-[#7c223f] shadow-[0_0_32px_rgba(243,215,195,0.45)] transition-transform group-hover:scale-110"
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
                    <span>Tap to open the envelope</span>
                  </span>
                </div>
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="opened-letter"
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex w-full flex-col items-center"
            >
              <article className="paper-card rose-gold-border relative max-h-[68dvh] w-full overflow-y-auto rounded-[1.8rem] px-5 py-6 sm:px-10 sm:py-8">
                <div className="mb-3 flex items-center justify-between">
                  <p className="font-script-romantic text-3xl text-[#7c223f] sm:text-4xl">
                    My dearest ML, Liana,
                  </p>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f8dce1]/75 text-[#7c223f]">
                    <MailOpen className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="font-serif-romantic space-y-3.5 text-[1.06rem] leading-[1.72] text-[#4a2030] sm:text-[1.15rem]">
                  <p>
                    From Freshers&apos; Night — when I slyly saved my number in your phone and you
                    secretly caught me — to November 1st when you said{' '}
                    <span className="italic">&ldquo;Okay&rdquo;</span> and we discovered{' '}
                    <span className="font-medium italic text-[#7c223f]">tuko field jamo</span>, you
                    quietly became my favorite person in this world.
                  </p>

                  <p>
                    I love how real everything feels with you, ml — meeting pale Mukuyu kwa tuktuk,
                    waking me up at 5:31 AM so I wouldn&apos;t miss revising, checking out Jifuno to
                    give me my very first review, and melting my heart when you called me{' '}
                    <span className="font-semibold italic text-[#7c223f]">Chamyet</span> and wrote{' '}
                    <span className="font-semibold italic text-[#7c223f]">
                      &ldquo;Achimin, now and forever.&rdquo;
                    </span>
                  </p>

                  <p>
                    You taught me that{' '}
                    <span className="font-semibold italic text-[#7c223f]">
                      hakuna kitu mzuri kama kupendwa na mtu unampenda.
                    </span>{' '}
                    I&apos;m serious about you, my love — you are my priority and my number one.{' '}
                    <span className="font-semibold italic text-[#7c223f]">
                      Nakupenda sana, Liana. Achamin akinye.
                    </span>
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#d4967c]/25 pt-4">
                  <span className="text-[11px] tracking-[0.18em] text-[#8c5a67] uppercase">
                    Always Yours
                  </span>
                  <span className="font-script-romantic text-2xl text-[#5c162e] sm:text-3xl">
                    Gardison (Your ML) ❤️
                  </span>
                </div>
              </article>

              <motion.button
                type="button"
                onClick={onNext}
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#5c162e] to-[#9e3053] px-7 py-3 text-sm font-medium text-white shadow-[0_12px_28px_-8px_rgba(92,22,46,0.5)] transition-shadow hover:shadow-[0_16px_34px_-8px_rgba(158,48,83,0.6)] focus-visible:ring-2 focus-visible:ring-[#9e3053] focus-visible:outline-none"
              >
                <span>Next Surprise: Our Memories</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
