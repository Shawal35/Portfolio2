import { cn } from './cn';

// `interactive` adds a soft glow on hover. It deliberately does not move the
// card: transforming a backdrop-blurred layer is expensive on modest laptops.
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
          'transition-shadow duration-300 hover:shadow-glow',
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}
