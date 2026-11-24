import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { FINE_POINTER, useMediaQuery } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const SIZE = 520;
const SPRING = { stiffness: 120, damping: 22, mass: 0.6 };

// Soft light that trails the mouse. Not rendered on touch devices or with
// reduced motion.
export default function CursorGlow() {
  const finePointer = useMediaQuery(FINE_POINTER);
  const reduced = useReducedMotion();
  const enabled = finePointer && !reduced;
  const x = useMotionValue(-SIZE);
  const y = useMotionValue(-SIZE);
  const springX = useSpring(x, SPRING);
  const springY = useSpring(y, SPRING);

  useEffect(() => {
    if (!enabled) return undefined;
    const onPointerMove = (event) => {
      x.set(event.clientX - SIZE / 2);
      y.set(event.clientY - SIZE / 2);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 -z-10 rounded-full"
      style={{
        x: springX,
        y: springY,
        width: SIZE,
        height: SIZE,
        background: 'radial-gradient(closest-side, rgb(var(--c-accent) / 0.08), transparent)',
      }}
    />
  );
}
