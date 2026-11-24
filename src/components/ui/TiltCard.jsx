import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { FINE_POINTER, useMediaQuery } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from './cn';

const MAX_TILT = 5; // degrees
const SPRING = { stiffness: 180, damping: 20, mass: 0.5 };

// Glass card that tilts toward the pointer and shows a spotlight under it.
// Tilt is mouse-only and off for reduced motion; the spotlight is a plain fade.
export default function TiltCard({ className, children }) {
  const ref = useRef(null);
  const finePointer = useMediaQuery(FINE_POINTER);
  const reduced = useReducedMotion();
  const tilt = finePointer && !reduced;
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(x, SPRING);
  const rotateY = useSpring(y, SPRING);

  const onPointerMove = (event) => {
    const rect = ref.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    ref.current.style.setProperty('--spot-x', `${px * 100}%`);
    ref.current.style.setProperty('--spot-y', `${py * 100}%`);
    if (tilt) {
      x.set((0.5 - py) * 2 * MAX_TILT);
      y.set((px - 0.5) * 2 * MAX_TILT);
    }
  };

  const onPointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.article
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className={cn('glass group overflow-hidden', className)}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgb(var(--c-accent) / 0.13), transparent 65%)',
        }}
      />
      {children}
    </motion.article>
  );
}
