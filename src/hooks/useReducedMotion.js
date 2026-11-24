import { useMediaQuery } from './useMediaQuery';

export const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

export function useReducedMotion() {
  return useMediaQuery(REDUCED_MOTION);
}
