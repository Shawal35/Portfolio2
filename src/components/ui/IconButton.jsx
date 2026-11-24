import { forwardRef } from 'react';
import { cn } from './cn';

const BASE =
  'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line/20 bg-surface/60 text-muted transition duration-300 ease-out-expo hover:border-accent/70 hover:text-accent motion-safe:hover:-translate-y-0.5';

// Icon-only control. `label` is required because there is no visible text.
const IconButton = forwardRef(function IconButton(
  { href, external = false, label, icon: Icon, className, ...rest },
  ref,
) {
  const shared = { ref, 'aria-label': label, title: label, className: cn(BASE, className) };
  const icon = <Icon size={18} aria-hidden="true" />;

  if (href) {
    const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
    return (
      <a href={href} {...shared} {...externalProps} {...rest}>
        {icon}
      </a>
    );
  }

  return (
    <button type="button" {...shared} {...rest}>
      {icon}
    </button>
  );
});

export default IconButton;
