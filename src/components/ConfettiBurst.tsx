import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

interface ConfettiBurstProps {
  triggerKey: number;
}

const COLORS = ['#f3d7c3', '#e5b79c', '#f29cb4', '#d86a8a', '#fff4ee', '#d4a373'];

export const ConfettiBurst: React.FC<ConfettiBurstProps> = ({ triggerKey }) => {
  const pieces = useMemo(() => {
    return Array.from({ length: 28 }, (_, i) => {
      const angle = (i / 28) * Math.PI * 2 + (i % 3) * 0.12;
      const distance = 90 + ((i * 37) % 160);
      return {
        id: `${triggerKey}-${i}`,
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance - 40,
        rotate: (i % 2 === 0 ? 1 : -1) * (120 + ((i * 29) % 240)),
        color: COLORS[i % COLORS.length],
        size: 6 + (i % 5),
        isHeart: i % 4 === 0,
        delay: (i % 6) * 0.03,
      };
    });
  }, [triggerKey]);

  if (triggerKey <= 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 flex items-center justify-center overflow-hidden"
    >
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
          animate={{
            x: p.x,
            y: p.y + 110,
            scale: [0, 1.15, 0.9],
            opacity: [0, 1, 1, 0],
            rotate: p.rotate,
          }}
          transition={{ duration: 1.9, delay: p.delay, ease: [0.22, 1, 0.36, 1] }}
          className="absolute"
        >
          {p.isHeart ? (
            <svg viewBox="0 0 24 24" width={p.size + 5} height={p.size + 5}>
              <path
                fill={p.color}
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              />
            </svg>
          ) : (
            <span
              className="block rounded-full"
              style={{
                width: p.size,
                height: p.size * 1.4,
                backgroundColor: p.color,
              }}
            />
          )}
        </motion.span>
      ))}
    </div>
  );
};
