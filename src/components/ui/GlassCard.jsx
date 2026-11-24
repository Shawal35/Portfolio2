import { cn } from './cn';

// `interactive` adds the lift-and-glow hover used by skill and link cards.
export default function GlassCard({
  as: Component = 'div',
  interactive = false,
  className,
  children,
  ...rest
}) {
  return (
    <Component
      className={cn(
        'glass',
        interactive &&
          'transition duration-500 ease-out-expo hover:shadow-glow motion-safe:hover:-translate-y-1.5',
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}
