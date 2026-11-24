import { cn } from './cn';

// Labelled input or textarea with an inline, screen-reader-announced error.
export default function FormField({ id, label, error, multiline = false, className, ...rest }) {
  const Control = multiline ? 'textarea' : 'input';
  const errorId = `${id}-error`;

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-ink">
        {label}
      </label>
      <Control
        id={id}
        name={id}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          'block w-full rounded-xl border bg-bg/60 px-4 py-3 text-base text-ink placeholder:text-muted/70 transition-colors duration-300',
          multiline ? 'min-h-[9rem] resize-y' : 'min-h-[48px]',
          error ? 'border-warm' : 'border-line/25 hover:border-line/45 focus:border-accent',
        )}
        {...rest}
      />
      {error && (
        <p id={errorId} className="mt-2 text-sm text-warm">
          {error}
        </p>
      )}
    </div>
  );
}
