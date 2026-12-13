import { cn } from './cn';

// Labelled input or textarea with an inline, screen-reader-announced error.
// `icon` shows a leading icon that lights up on focus; `hint` is a short note
// beside the label, such as a character count. `grow` lets a textarea fill
// the height its grid row gives it.
export default function FormField({
  id,
  label,
  error,
  multiline = false,
  icon: Icon,
  hint,
  grow = false,
  className,
  ...rest
}) {
  const Control = multiline ? 'textarea' : 'input';
  const errorId = `${id}-error`;

  return (
    <div className={cn(grow && 'flex flex-col', className)}>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="block text-sm font-medium text-ink">
          {label}
        </label>
        {hint && (
          <span aria-hidden="true" className="font-mono text-xs text-muted">
            {hint}
          </span>
        )}
      </div>
      <div className={cn('relative', grow && 'flex flex-1 flex-col')}>
        <Control
          id={id}
          name={id}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            'peer block w-full rounded-xl border bg-bg/60 px-4 py-3 text-base text-ink transition-[border-color,box-shadow] duration-300 placeholder:text-muted/60 focus:shadow-[0_0_0_4px_rgb(var(--c-accent)/0.12)]',
            multiline ? 'min-h-[9rem] resize-y' : 'min-h-[48px]',
            grow && 'flex-1',
            Icon && 'pl-11',
            error ? 'border-warm' : 'border-line/25 hover:border-line/45 focus:border-accent',
          )}
          {...rest}
        />
        {Icon && (
          <Icon
            size={17}
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute left-4 text-muted transition-colors duration-300 peer-focus:text-accent',
              multiline ? 'top-[0.9rem]' : 'top-1/2 -translate-y-1/2',
            )}
          />
        )}
      </div>
      {error && (
        <p id={errorId} className="mt-2 text-sm text-warm">
          {error}
        </p>
      )}
    </div>
  );
}
