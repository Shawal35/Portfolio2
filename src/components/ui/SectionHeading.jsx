import { sections } from '../../data/portfolio';
import { cn } from './cn';
import { Reveal } from './Reveal';

// Eyebrow number and label come from the `sections` list in the data file.
export default function SectionHeading({ id, title, description, className }) {
  const index = sections.findIndex((section) => section.id === id);
  const number = String(index + 1).padStart(2, '0');

  return (
    <Reveal className={cn('mb-12 max-w-2xl md:mb-16', className)}>
      <p className="font-mono text-sm text-accent">
        {number} <span className="text-muted">/</span> {sections[index].label}
      </p>
      <h2 id={`${id}-title`} className="mt-3 text-title font-semibold text-ink">
        {title}
      </h2>
      <span aria-hidden="true" className="mt-5 block h-1 w-16 rounded-full bg-accent-gradient" />
      {description && <p className="mt-5 text-lead text-muted">{description}</p>}
    </Reveal>
  );
}
