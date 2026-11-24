import { cn } from './cn';

export default function Tag({ className, children }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md border border-line/20 bg-raised/70 px-2.5 py-1 font-mono text-xs leading-5 text-muted',
        className,
      )}
    >
      {children}
    </span>
  );
}
