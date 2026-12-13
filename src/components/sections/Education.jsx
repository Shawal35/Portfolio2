import { motion } from 'framer-motion';
import { ArrowRight, Award, CalendarDays, CircleCheck, GraduationCap, MapPin } from 'lucide-react';
import { education } from '../../data/portfolio';
import { EASE } from '../ui/cn';
import GlassCard from '../ui/GlassCard';
import { Reveal } from '../ui/Reveal';
import Section from '../ui/Section';

// One tick per year between the start and end year, filled left to right.
function YearTrack({ startYear, endYear }) {
  const years = Array.from({ length: endYear - startYear + 1 }, (_, index) => startYear + index);

  return (
    <div aria-hidden="true" className="mt-7 flex items-center gap-3 font-mono text-xs text-muted">
      <span>{startYear}</span>
      <span className="relative h-1.5 flex-1 rounded-full bg-line/15">
        <motion.span
          className="absolute inset-y-0 left-0 rounded-full bg-accent-gradient"
          initial={{ width: '0%' }}
          whileInView={{ width: '100%' }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.3, ease: EASE }}
        />
        {years.map((year, index) => (
          <span
            key={year}
            className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-surface bg-accent"
            style={{ left: `${(index / (years.length - 1)) * 100}%` }}
          />
        ))}
      </span>
      <span>{endYear}</span>
    </div>
  );
}

function EducationCard({
  degree,
  school,
  location,
  period,
  startYear,
  endYear,
  status,
  highlightLabel,
  highlight,
  highlightHref,
}) {
  return (
    <GlassCard className="overflow-hidden p-6 sm:p-8">
      <GraduationCap
        aria-hidden="true"
        size={220}
        strokeWidth={1}
        className="pointer-events-none absolute -right-10 -top-14 rotate-12 text-accent/[0.05]"
      />

      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent-gradient text-on-accent shadow-button">
            <GraduationCap size={28} aria-hidden="true" />
          </span>
          {status && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-500">
              <CircleCheck size={14} aria-hidden="true" />
              {status}
            </span>
          )}
        </div>

        <h3 className="mt-6 text-2xl font-semibold text-ink sm:text-[1.75rem]">{degree}</h3>
        <p className="mt-1 font-display text-lg text-accent">{school}</p>

        <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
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

        {startYear && endYear && endYear > startYear && <YearTrack startYear={startYear} endYear={endYear} />}

        {highlight && (
          <div className="mt-7 flex gap-3.5 rounded-xl border border-line/10 bg-surface/80 p-4">
            <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
              <Award size={16} aria-hidden="true" />
            </span>
            <div className="min-w-0 text-sm leading-relaxed">
              {highlightLabel && <p className="font-semibold text-ink">{highlightLabel}</p>}
              <p className="text-muted">{highlight}</p>
              {highlightHref && (
                <a
                  href={highlightHref}
                  className="group/link mt-2 inline-flex items-center gap-1.5 font-medium text-accent"
                >
                  See the project
                  <ArrowRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform duration-300 motion-safe:group-hover/link:translate-x-1"
                  />
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </GlassCard>
  );
}

export default function Education() {
  return (
    <Section id="education" title={education.title} description={education.description} split>
      <ul className="grid gap-5">
        {education.items.map((item) => (
          <Reveal as="li" key={`${item.school}-${item.degree}`}>
            <EducationCard {...item} />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
