import SectionHeading from './SectionHeading';

// Landmark wrapper shared by every content section: spacing, gutter, heading.
export default function Section({ id, title, description, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-20 md:py-28">
      <div className="shell">
        <SectionHeading id={id} title={title} description={description} />
        {children}
      </div>
    </section>
  );
}
