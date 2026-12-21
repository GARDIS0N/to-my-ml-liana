import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Sparkles } from 'lucide-react';
import { ourDreams } from '../config/loveConfig';
import { WhenYouMissMeSection } from './WhenYouMissMeSection';

export const DreamsFutureSection: React.FC = () => {
  return (
    <section
      id="dreams"
      aria-labelledby="dreams-heading"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-22"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75 }}
        className="mb-12 text-center"
      >
        <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.25em] text-[#b9755d] uppercase">
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          Chapter Six
        </span>
        <h2
          id="dreams-heading"
          className="font-serif-romantic mt-2 text-3xl font-semibold text-[#5c162e] sm:text-5xl"
        >
          Our Dreams &amp; Future
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-[#6e3b4b] sm:text-base">
          What we&apos;re building together — from reuniting in January to watching both of us
          prosper side by side.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {ourDreams.map((dream, idx) => (
          <motion.article
            key={dream.title}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: (idx % 2) * 0.08 }}
            className="paper-card rose-gold-border relative overflow-hidden rounded-3xl p-6 sm:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-[#f8dce1]/45 blur-2xl"
            />
            <div className="relative flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7c223f] to-[#b9755d] font-serif-romantic text-lg font-semibold text-[#fff8f5] shadow-sm">
                0{idx + 1}
              </div>
              <div>
                <h3 className="font-serif-romantic text-2xl font-semibold text-[#5c162e]">
                  {dream.title}
                </h3>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs font-medium tracking-wider text-[#b9755d] uppercase">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  <span>{dream.subtitle}</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#5a2f3d] sm:text-[0.95rem]">
                  {dream.body}
                </p>
                {dream.quote && (
                  <p className="mt-3.5 border-t border-[#d4967c]/25 pt-2.5 font-serif-romantic text-base italic text-[#7c223f]">
                    {dream.quote}
                  </p>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Interactive "When You Miss Me" comfort notes right beneath Our Future */}
      <div className="mt-16">
        <WhenYouMissMeSection />
      </div>
    </section>
  );
};
