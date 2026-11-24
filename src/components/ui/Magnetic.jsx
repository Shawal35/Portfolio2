import { motion, useMotionValue, useSpring } from 'framer-motion';
import { FINE_POINTER, useMediaQuery } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const SPRING = { stiffness: 220, damping: 18, mass: 0.4 };

// Pulls its child slightly toward the pointer. Mouse-only; off for reduced motion.
export default function Magnetic({ strength = 0.3, children }) {
  const finePointer = useMediaQuery(FINE_POINTER);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, SPRING);
  const springY = useSpring(y, SPRING);

  if (!finePointer || reduced) return children;

  const onPointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const onPointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      className="inline-flex"
      style={{ x: springX, y: springY }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {children}
    </motion.span>
  );
}
