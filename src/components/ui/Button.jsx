import { cn } from './cn';

const BASE =
  'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition duration-300 ease-out-expo disabled:cursor-not-allowed';

const VARIANTS = {
  primary: 'bg-accent-gradient text-on-accent shadow-button hover:brightness-110',
  secondary:
    'border border-line/25 bg-surface/60 text-ink hover:border-accent/70 hover:bg-raised/80',
  ghost: 'text-muted hover:bg-raised/70 hover:text-ink',
};

// Renders a link when `href` is given, otherwise a button.
export default function Button({
  href,
  external = false,
  variant = 'primary',
  icon: Icon,
  className,
  children,
  ...rest
}) {
  const classes = cn(BASE, VARIANTS[variant], className);
  const content = (
    <>
      {Icon && <Icon size={17} aria-hidden="true" className="shrink-0" />}
      {children}
    </>
  );

  if (href) {
    const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
    return (
      <a href={href} className={classes} {...externalProps} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}
