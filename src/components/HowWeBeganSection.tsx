import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

export const HowWeBeganSection: React.FC = () => {
  return (
    <section
      id="began"
      aria-labelledby="began-heading"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20"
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
          Chapter One
        </span>
        <h2
          id="began-heading"
          className="font-serif-romantic mt-2 text-3xl font-semibold text-[#5c162e] sm:text-5xl"
        >
          How Our Story Began
        </h2>
        <div className="mx-auto mt-4 h-px w-20 bg-gradient-to-r from-transparent via-[#d4967c] to-transparent" />
      </motion.div>

      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left: Real photograph */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5"
        >
          <div className="paper-card rose-gold-border relative overflow-hidden rounded-[2rem] p-3">
            <div className="aspect-[3/4] overflow-hidden rounded-[1.5rem] bg-[#f8e8de]">
              <img
                src={`${import.meta.env.BASE_URL}photos/photo-1.jpg`}
                alt="Gardison and Liana walking together on a sunlit road"
                loading="eager"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="px-3 pt-3.5 pb-1.5 text-center">
              <p className="font-serif-romantic text-lg font-medium italic text-[#5c162e]">
                &ldquo;My heart noticed you long before we officially became a thing.&rdquo;
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right: Authentic origin story */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8 }}
          className="paper-card rose-gold-border rounded-[2rem] p-6 sm:p-10 lg:col-span-7"
        >
          <p className="font-script-romantic text-3xl text-[#7c223f]">
            It started at Freshers&apos; Night...
          </p>

          <div className="mt-5 space-y-4 text-sm leading-[1.85] text-[#4a2030] sm:text-base">
            <p>
              I still laugh every time I think about how this all started. The very first day I met
              you at your school&apos;s Freshers&apos; Night, something about you caught my eye
              immediately. When I asked to see your phone, I had a whole little mission — I saved my
              number in your phone and called myself so I wouldn&apos;t lose you. Weeks later, when
              I finally confessed my &ldquo;master plan,&rdquo; you hit me with{' '}
              <span className="font-medium italic text-[#7c223f]">
                &ldquo;Bytha hio day I noticed it!&rdquo;
              </span>
            </p>

            <p>
              On <strong className="font-semibold text-[#5c162e]">October 17, 2026</strong>, I sent
              that simple <span className="italic">&ldquo;Heey! 😊&rdquo;</span>. The next day we
              introduced ourselves — <span className="italic">&ldquo;Am liana&rdquo;</span> and{' '}
              <span className="italic">&ldquo;I&apos;m Gardison&rdquo;</span> — and I couldn&apos;t
              even pretend to be chill. I told you straight up:{' '}
              <span className="font-medium italic text-[#7c223f]">
                &ldquo;You gorgeous though!&rdquo;
              </span>{' '}
              and{' '}
              <span className="font-medium italic text-[#7c223f]">
                &ldquo;Tbh I like you! 😊&rdquo;
              </span>
              . You tried to keep me in the friendzone with{' '}
              <span className="italic">&ldquo;Friends like friends.........&rdquo;</span>, and I just
              smiled and said <span className="italic">&ldquo;Sawa!&rdquo;</span>
            </p>

            <p>
              Then came <strong className="font-semibold text-[#5c162e]">November 1, 2026</strong>.
              Late at night, I told you we were low-key starting to like each other and asked,{' '}
              <span className="italic">&ldquo;Let&apos;s give it a chance! 😊&rdquo;</span> — and
              you said <strong className="font-semibold text-[#5c162e]">&ldquo;Okay.&rdquo;</strong>{' '}
              That same night we found out we&apos;re both in the medical world — you in{' '}
              <strong className="font-semibold text-[#5c162e]">
                Perioperative Theatre Technology
              </strong>{' '}
              and me in{' '}
              <strong className="font-semibold text-[#5c162e]">Medical Laboratory Science</strong>{' '}
              (<span className="italic">&ldquo;tuko field jamo!&rdquo;</span>). At 11:33 PM, I typed{' '}
              <span className="font-medium italic text-[#7c223f]">
                &ldquo;Anyways goodnight ml 😍&rdquo;
              </span>{' '}
              for the very first time — and our story truly began.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {['Freshers’ Night', 'Oct 17 • First Heey!', 'Nov 1 • First “ML”', 'Field Jamo'].map(
              (chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#d4967c]/35 bg-[#fdf0ed] px-3 py-1 text-xs font-medium text-[#7c223f]"
                >
                  <Heart className="h-3 w-3 fill-[#c96f88] text-[#c96f88]" aria-hidden="true" />
                  <span>{chip}</span>
                </span>
              )
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
