import { CalendarDays, GraduationCap, MapPin } from 'lucide-react';
import { education } from '../../data/portfolio';
import GlassCard from '../ui/GlassCard';
import { Reveal } from '../ui/Reveal';
import Section from '../ui/Section';

export default function Education() {
  return (
    <Section id="education" title={education.title}>
      <ul className="grid gap-5">
        {education.items.map(({ degree, school, location, period }) => (
          <Reveal as="li" key={`${school}-${degree}`}>
            <GlassCard className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:gap-7 sm:p-8">
              <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent-gradient text-on-accent">
                <GraduationCap size={28} aria-hidden="true" />
              </span>
              <div className="flex-1">
                <h3 className="text-2xl font-semibold text-ink">{degree}</h3>
                <p className="mt-1 font-display text-lg text-accent">{school}</p>
              </div>
              <dl className="space-y-1.5 text-sm text-muted">
                <div className="flex items-center gap-2">
                  <dt className="sr-only">Period</dt>
                  <CalendarDays size={15} aria-hidden="true" />
                  <dd>{period}</dd>
                </div>
                <div className="flex items-center gap-2">
                  <dt className="sr-only">Location</dt>
                  <MapPin size={15} aria-hidden="true" />
                  <dd>{location}</dd>
                </div>
              </dl>
            </GlassCard>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
