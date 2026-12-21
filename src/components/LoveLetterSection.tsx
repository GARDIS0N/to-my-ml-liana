import React from 'react';
import { motion } from 'framer-motion';
import { Feather, Heart } from 'lucide-react';

export const LoveLetterSection: React.FC = () => {
  return (
    <section
      id="letter"
      aria-labelledby="letter-heading"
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
          <Feather className="h-3.5 w-3.5" aria-hidden="true" />
          Chapter Five
        </span>
        <h2
          id="letter-heading"
          className="font-serif-romantic mt-2 text-3xl font-semibold text-[#5c162e] sm:text-5xl"
        >
          A Personal Love Letter to Liana
        </h2>
        <div className="mx-auto mt-4 h-px w-20 bg-gradient-to-r from-transparent via-[#d4967c] to-transparent" />
      </motion.div>

      <motion.article
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.8 }}
        className="paper-card rose-gold-border relative mx-auto max-w-3xl rounded-[2rem] px-6 py-10 sm:px-14 sm:py-14"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 left-4 h-8 w-8 rounded-tl-xl border-t border-l border-[#d4967c]/50"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-4 bottom-4 h-8 w-8 rounded-br-xl border-r border-b border-[#d4967c]/50"
        />

        <p className="font-script-romantic text-3xl text-[#7c223f] sm:text-4xl">
          My dearest ML, Liana,
        </p>

        <div className="font-serif-romantic mt-6 space-y-5 text-lg leading-[1.88] text-[#4a2030] sm:text-[1.2rem]">
          <p>
            If you had told me back at Freshers&apos; Night — when I was slyly saving my number in
            your phone and hoping you wouldn&apos;t catch me — that a few weeks later you&apos;d be
            my favorite person in the whole world, I would have smiled and hoped it was true. And
            now here we are.
          </p>

          <p>
            I love how natural everything feels with you, ml. From our first afternoon meeting pale
            Mukuyu kwa tuktuk, to our late-night talks when neither of us wants to sleep, to how you
            actually set your alarm to wake me up at 5:31 AM so I wouldn&apos;t miss revising — you
            show up for me in ways that stay in my heart. Even when I showed you Jifuno at midnight,
            you didn&apos;t just brush it off; you checked it out and told me you should appreciate
            my work. That meant more to me than you know.
          </p>

          <p>
            And honestly, Liana, the day you surprised me by calling me{' '}
            <span className="font-semibold italic text-[#7c223f]">Chamyet</span> and telling me{' '}
            <span className="font-semibold italic text-[#7c223f]">
              &ldquo;Achimin, now and forever&rdquo;
            </span>
            , you completely won me over all over again. Hearing you sing in Kikuyu, laughing at
            your <span className="italic">&ldquo;Happy Mashujaa Day&rdquo;</span> on Jamhuri Day,
            and reading your <span className="italic">&ldquo;sweet pillows 💕&rdquo;</span> every
            night — these are the little moments that make me realize{' '}
            <span className="font-semibold italic text-[#7c223f]">
              hakuna kitu mzuri kama kupendwa na mtu unampenda.
            </span>
          </p>

          <p>
            I&apos;m serious about you, my love. I want you to always feel respected, heard, safe,
            and valued with me. Even when we&apos;re miles apart over the holidays and missing each
            other like crazy, remember you are my priority and my number one.{' '}
            <span className="font-semibold italic text-[#7c223f]">
              Nakupenda sana, Liana. Achamin akinye.
            </span>
          </p>
        </div>

        <div className="mt-10 flex flex-col items-end border-t border-[#d4967c]/25 pt-6">
          <span className="text-xs tracking-[0.2em] text-[#8c5a67] uppercase">
            Always Yours,
          </span>
          <div className="mt-1 flex items-center gap-2">
            <span className="font-script-romantic text-3xl text-[#5c162e] sm:text-4xl">
              Gardison (Your ML)
            </span>
            <Heart className="h-5 w-5 fill-[#b83b5e] text-[#b83b5e]" aria-hidden="true" />
          </div>
        </div>
      </motion.article>
    </section>
  );
};
