import { useEffect } from 'react';
import { motion } from 'framer-motion';
import LogoMark from '../ui/LogoMark';

const DRAW_MS = 1100; // plus a 0.35s fade-out keeps the intro under 1.5s

// Full-screen intro: the "HS" monogram draws in, then the overlay fades away.
export default function Preloader({ onDone }) {
  useEffect(() => {
    const timer = setTimeout(onDone, DRAW_MS);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <motion.div
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-[100] grid place-items-center bg-bg"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <LogoMark animated className="h-20 w-auto" />
    </motion.div>
  );
}
