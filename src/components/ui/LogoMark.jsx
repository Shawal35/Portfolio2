import { useId } from 'react';
import { motion } from 'framer-motion';
import { EASE } from './cn';

const LETTERS = [
  { d: 'M9 8V40M9 24H29M29 8V40', delay: 0, duration: 0.6 },
  {
    d: 'M63 15C61 10 56 7 50 7C44 7 40 11 40 16C40 22 46 23 51 24C57 25 63 27 63 33C63 38 58 41 52 41C46 41 41 38 39 33',
    delay: 0.25,
    duration: 0.7,
  },
];

// The "HS" monogram. With `animated`, the strokes draw in (used by the preloader).
export default function LogoMark({ animated = false, className }) {
  const gradientId = useId();

  return (
    <svg viewBox="0 0 72 48" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="72" y2="48" gradientUnits="userSpaceOnUse">
          <stop style={{ stopColor: 'rgb(var(--c-accent))' }} />
          <stop offset="1" style={{ stopColor: 'rgb(var(--c-accent-2))' }} />
        </linearGradient>
      </defs>
      {LETTERS.map(({ d, delay, duration }) => (
        <motion.path
          key={d}
          d={d}
          stroke={`url(#${gradientId})`}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={animated ? { pathLength: 0, opacity: 0 } : false}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration, delay, ease: EASE }}
        />
      ))}
    </svg>
  );
}
