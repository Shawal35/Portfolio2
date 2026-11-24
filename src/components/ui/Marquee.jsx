import { useReducedMotion } from '../../hooks/useReducedMotion';
import { brandIcons } from './iconMap';

// Endless strip of technology names. Purely decorative (the same names are
// listed as tags), so it is hidden from assistive tech and removed entirely
// for reduced motion.
export default function Marquee({ items }) {
  const reduced = useReducedMotion();
  if (reduced) return null;

  // The list is rendered twice and shifted by half its width for a seamless loop.
  const loop = [...items, ...items];

  return (
    <div
      aria-hidden="true"
      className="mt-14 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
    >
      <ul className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {loop.map((item, index) => {
          const Icon = brandIcons[item.icon];
          return (
            <li
              key={`${item.name}-${index}`}
              className="flex items-center gap-2.5 pr-12 font-mono text-sm text-muted"
            >
              {Icon && <Icon size={18} className="text-accent" />}
              {item.name}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
