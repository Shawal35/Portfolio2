import { motion } from 'framer-motion';
import { EASE } from './cn';

const VIEWPORT = { once: true, margin: '0px 0px -12% 0px' };

// Fades and rises its content the first time it scrolls into view.
export function Reveal({ as = 'div', x = 0, y = 24, delay = 0, children, ...rest }) {
  const Component = motion[as];
  return (
    <Component
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.7, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Component>
  );
}

// Container that reveals its RevealItem children one after another.
export function RevealGroup({ as = 'div', stagger = 0.08, delay = 0, children, ...rest }) {
  const Component = motion[as];
  return (
    <Component
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
      {...rest}
    >
      {children}
    </Component>
  );
}

export function RevealItem({ as = 'div', x = 0, y = 20, children, ...rest }) {
  const Component = motion[as];
  return (
    <Component
      variants={{
        hidden: { opacity: 0, x, y },
        show: { opacity: 1, x: 0, y: 0, transition: { duration: 0.6, ease: EASE } },
      }}
      {...rest}
    >
      {children}
    </Component>
  );
}
