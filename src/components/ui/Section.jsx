import { cn } from './cn';
import SectionHeading from './SectionHeading';

// Landmark wrapper shared by every content section: spacing, gutter, heading.
// `split` puts the heading beside the content on large screens, for short
// sections that would otherwise leave a wide empty band.
export default function Section({ id, title, description, split = false, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-20 md:py-28">
      <div className={cn('shell', split && 'lg:grid lg:grid-cols-12 lg:items-center lg:gap-12')}>
        <SectionHeading
          id={id}
          title={title}
          description={description}
          className={split ? 'lg:col-span-5 lg:mb-0' : undefined}
        />
        {split ? <div className="lg:col-span-7">{children}</div> : children}
      </div>
    </section>
  );
}
