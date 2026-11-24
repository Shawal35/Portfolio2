import { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const TYPE_MS = 75;
const DELETE_MS = 35;
const HOLD_MS = 1700;
const GAP_MS = 350;
const REDUCED_SWAP_MS = 2600;

// Typewriter that cycles through `phrases`. With reduced motion it swaps
// whole phrases instead of typing them. Screen readers get the full list once.
export default function TypedText({ phrases, paused = false, className }) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const phrase = phrases[index];

  useEffect(() => {
    if (paused) return undefined;
    const nextPhrase = () => setIndex((current) => (current + 1) % phrases.length);

    if (reduced) {
      const timer = setTimeout(nextPhrase, REDUCED_SWAP_MS);
      return () => clearTimeout(timer);
    }

    const finishedTyping = !deleting && length === phrase.length;
    const finishedDeleting = deleting && length === 0;

    let delay = deleting ? DELETE_MS : TYPE_MS;
    if (finishedTyping) delay = HOLD_MS;
    if (finishedDeleting) delay = GAP_MS;

    const timer = setTimeout(() => {
      if (finishedTyping) {
        setDeleting(true);
      } else if (finishedDeleting) {
        setDeleting(false);
        nextPhrase();
      } else {
        setLength((current) => current + (deleting ? -1 : 1));
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [paused, reduced, deleting, length, phrase, phrases.length]);

  return (
    <span className={className}>
      <span className="sr-only">{phrases.join(', ')}</span>
      <span aria-hidden="true">
        {reduced ? phrase : phrase.slice(0, length)}
        <span className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[0.18em] bg-warm motion-safe:animate-caret" />
      </span>
    </span>
  );
}
