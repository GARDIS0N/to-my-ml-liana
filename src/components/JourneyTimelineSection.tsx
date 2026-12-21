import React from 'react';
import { motion } from 'framer-motion';
import { CalendarHeart, Heart } from 'lucide-react';
import { journeyTimeline } from '../config/loveConfig';

export const JourneyTimelineSection: React.FC = () => {
  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="relative z-10 mx-auto max-w-5xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-22"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75 }}
        className="mb-12 text-center"
      >
        <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.25em] text-[#b9755d] uppercase">
          <CalendarHeart className="h-3.5 w-3.5" aria-hidden="true" />
          Chapter Two
        </span>
        <h2
          id="journey-heading"
          className="font-serif-romantic mt-2 text-3xl font-semibold text-[#5c162e] sm:text-5xl"
        >
          Our Journey
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-[#6e3b4b] sm:text-base">
          Every date, every milestone, and every real moment that brought us from strangers at
          Freshers&apos; Night to my favorite person in the world.
        </p>
      </motion.div>

      <div className="relative">
        {/* Vertical rose-gold timeline rail */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-4 w-px bg-gradient-to-b from-[#d4967c]/20 via-[#b83b5e]/55 to-[#d4967c]/20 md:left-1/2 md:-translate-x-1/2"
        />

        <div className="space-y-6 md:space-y-8">
          {journeyTimeline.map((item, idx) => {
            const isRight = idx % 2 === 1;
            return (
              <motion.article
                key={item.date}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.55 }}
                className={`relative flex flex-col md:flex-row ${
                  isRight ? 'md:justify-end' : 'md:justify-start'
                }`}
              >
                {/* Heart node on rail */}
                <div
                  aria-hidden="true"
                  className="absolute top-6 left-4 z-10 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full border border-[#f3d7c3] bg-gradient-to-br from-[#9e3053] to-[#b9755d] shadow-md md:left-1/2"
                >
                  <Heart className="h-3.5 w-3.5 fill-[#fff8f5] text-[#fff8f5]" />
                </div>

                {/* Card */}
                <div
                  className={`ml-10 md:ml-0 md:w-[46%] ${isRight ? 'md:pl-4' : 'md:pr-4'}`}
                >
                  <div className="paper-card rose-gold-border rounded-3xl p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold tracking-wider text-[#9e3053] uppercase">
                        {item.date}
                      </span>
                      <span className="rounded-full bg-[#f8dce1]/75 px-2.5 py-0.5 text-[11px] font-medium text-[#7c223f]">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="font-serif-romantic mt-2 text-2xl font-semibold text-[#5c162e]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#5a2f3d]">
                      {item.summary}
                    </p>

                    <blockquote className="mt-3.5 rounded-2xl border-l-2 border-[#b83b5e]/60 bg-[#fdf0ed]/80 px-3.5 py-2 font-serif-romantic text-base italic text-[#7c223f]">
                      {item.quote}
                    </blockquote>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
