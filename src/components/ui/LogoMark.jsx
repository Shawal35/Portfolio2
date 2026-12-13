import { useId } from 'react';
import { motion } from 'framer-motion';
import { EASE } from './cn';

const LETTERS = [
  {
    d: 'M33 15C31 10 26 7 20 7C14 7 10 11 10 16C10 22 16 23 21 24C27 25 33 27 33 33C33 38 28 41 22 41C16 41 11 38 9 33',
    delay: 0,
    duration: 0.7,
  },
  { d: 'M43 40V8L63 40V8', delay: 0.3, duration: 0.6 },
];

// The "SN" monogram. With `animated`, the strokes draw in (used by the preloader).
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
