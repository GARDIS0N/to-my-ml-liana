import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarHeart, Heart } from 'lucide-react';
import { loveConfig } from '../config/loveConfig';

interface TimeBreakdown {
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalDays: number;
}

function calculateBreakdown(start: Date, now: Date): TimeBreakdown | null {
  if (Number.isNaN(start.getTime()) || start > now) return null;

  let months =
    (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
  let days = now.getDate() - start.getDate();
  let hours = now.getHours() - start.getHours();
  let minutes = now.getMinutes() - start.getMinutes();
  let seconds = now.getSeconds() - start.getSeconds();

  if (seconds < 0) {
    seconds += 60;
    minutes -= 1;
  }
  if (minutes < 0) {
    minutes += 60;
    hours -= 1;
  }
  if (hours < 0) {
    hours += 24;
    days -= 1;
  }
  if (days < 0) {
    const prevMonthLastDay = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += prevMonthLastDay;
    months -= 1;
  }

  const totalDays = Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return { months, days, hours, minutes, seconds, totalDays };
}

export const RelationshipCounter: React.FC = () => {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const parsedStart = new Date(loveConfig.relationshipStartDate);
  const breakdown = calculateBreakdown(parsedStart, now);

  if (!breakdown) return null;

  return (
    <section
      aria-label="How long we have been together"
      className="relative z-10 mx-auto max-w-4xl px-4 pt-10 pb-4 sm:px-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="paper-card rose-gold-border relative overflow-hidden rounded-3xl p-6 text-center sm:p-8"
      >
        <div className="mb-2.5 inline-flex items-center gap-2 rounded-full bg-[#f8dce1]/65 px-3.5 py-1 text-[11px] font-medium tracking-[0.2em] text-[#7c223f] uppercase">
          <CalendarHeart className="h-3.5 w-3.5 text-[#9e3053]" aria-hidden="true" />
          <span>Since November 1, 2026</span>
        </div>

        <h2 className="font-serif-romantic text-2xl font-semibold text-[#5c162e] sm:text-3xl">
          Every Moment Since You Said &ldquo;Okay&rdquo;
        </h2>

        <div className="mt-5 grid grid-cols-5 gap-2 sm:gap-3">
          {[
            { label: 'Months', value: breakdown.months },
            { label: 'Days', value: breakdown.days },
            { label: 'Hours', value: breakdown.hours },
            { label: 'Mins', value: breakdown.minutes },
            { label: 'Secs', value: breakdown.seconds },
          ].map((unit) => (
            <div
              key={unit.label}
              className="rounded-2xl border border-[#d4967c]/30 bg-white/85 px-1.5 py-3 shadow-sm"
            >
              <div className="font-serif-romantic text-xl font-semibold text-[#7c223f] tabular-nums sm:text-3xl">
                {String(unit.value).padStart(2, '0')}
              </div>
              <div className="mt-0.5 text-[10px] tracking-wider text-[#8c5a67] uppercase sm:text-[11px]">
                {unit.label}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-[#7c4d5b]">
          <Heart className="h-3.5 w-3.5 fill-[#c96f88] text-[#c96f88]" aria-hidden="true" />
          <span>
            {breakdown.totalDays} days of calling you my ML — and this is only the beginning
          </span>
        </p>
      </motion.div>
    </section>
  );
};
