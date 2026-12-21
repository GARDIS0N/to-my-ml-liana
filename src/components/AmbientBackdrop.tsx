import React from 'react';

interface AmbientBackdropProps {
  variant?: 'light' | 'dark';
}

const PETALS = [
  { left: '6%', size: 18, duration: '19s', delay: '-2s', sway: '42px', opacity: 0.55 },
  { left: '16%', size: 14, duration: '24s', delay: '-8s', sway: '-36px', opacity: 0.45 },
  { left: '28%', size: 20, duration: '21s', delay: '-14s', sway: '50px', opacity: 0.5 },
  { left: '42%', size: 15, duration: '26s', delay: '-5s', sway: '-44px', opacity: 0.4 },
  { left: '56%', size: 19, duration: '20s', delay: '-11s', sway: '38px', opacity: 0.52 },
  { left: '69%', size: 13, duration: '23s', delay: '-17s', sway: '-32px', opacity: 0.42 },
  { left: '81%', size: 21, duration: '18s', delay: '-3s', sway: '46px', opacity: 0.5 },
  { left: '92%', size: 16, duration: '25s', delay: '-12s', sway: '-40px', opacity: 0.45 },
];

const HEARTS = [
  { left: '12%', size: 14, duration: '23s', delay: '-4s', drift: '28px', opacity: 0.35 },
  { left: '34%', size: 11, duration: '28s', delay: '-15s', drift: '-22px', opacity: 0.3 },
  { left: '52%', size: 16, duration: '25s', delay: '-9s', drift: '30px', opacity: 0.32 },
  { left: '74%', size: 12, duration: '27s', delay: '-19s', drift: '-26px', opacity: 0.34 },
  { left: '88%', size: 15, duration: '22s', delay: '-7s', drift: '20px', opacity: 0.3 },
];

export const AmbientBackdrop: React.FC<AmbientBackdropProps> = ({ variant = 'light' }) => {
  const petalFill = variant === 'dark' ? '#f3b7c6' : '#df8fa4';
  const heartFill = variant === 'dark' ? '#f0cfa0' : '#c96f88';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Floating rose petals */}
      {PETALS.map((petal, idx) => (
        <svg
          key={`petal-${idx}`}
          viewBox="0 0 32 32"
          width={petal.size}
          height={petal.size}
          className="animate-float-petal absolute top-0"
          style={
            {
              left: petal.left,
              '--duration': petal.duration,
              '--delay': petal.delay,
              '--sway-x': petal.sway,
              '--petal-opacity': petal.opacity,
            } as React.CSSProperties
          }
        >
          <path
            d="M16 2 C24 7, 29 16, 22 26 C18 30, 12 30, 9 25 C4 17, 8 7, 16 2 Z"
            fill={petalFill}
          />
          <path
            d="M16 4 C18 11, 18 19, 15 27"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="1"
            fill="none"
          />
        </svg>
      ))}

      {/* Softly glowing rising hearts */}
      {HEARTS.map((heart, idx) => (
        <svg
          key={`heart-${idx}`}
          viewBox="0 0 24 24"
          width={heart.size}
          height={heart.size}
          className="animate-float-heart absolute top-0"
          style={
            {
              left: heart.left,
              '--duration': heart.duration,
              '--delay': heart.delay,
              '--drift-x': heart.drift,
              '--heart-opacity': heart.opacity,
              filter:
                variant === 'dark'
                  ? 'drop-shadow(0 0 8px rgba(240, 207, 160, 0.55))'
                  : 'drop-shadow(0 0 6px rgba(201, 111, 136, 0.35))',
            } as React.CSSProperties
          }
        >
          <path
            fill={heartFill}
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          />
        </svg>
      ))}
    </div>
  );
};
