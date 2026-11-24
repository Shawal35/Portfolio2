import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { CalendarDays, MapPin } from 'lucide-react';
import { experience } from '../../data/portfolio';
import GlassCard from '../ui/GlassCard';
import { Reveal } from '../ui/Reveal';
import Section from '../ui/Section';
import Tag from '../ui/Tag';

function Role({ role, company, location, period, highlights, tags }) {
  const timelineRef = useRef(null);
  // The gradient line grows from the top as the timeline scrolls through view.
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 60%'],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <li>
      <Reveal>
        <GlassCard className="p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="text-2xl font-semibold text-ink">{role}</h3>
              <p className="mt-1 font-display text-lg text-accent">{company}</p>
            </div>
            <dl className="space-y-1.5 text-sm text-muted sm:text-right">
              <div className="flex items-center gap-2 sm:justify-end">
                <dt className="sr-only">Period</dt>
                <CalendarDays size={15} aria-hidden="true" />
                <dd>{period}</dd>
              </div>
              <div className="flex items-center gap-2 sm:justify-end">
                <dt className="sr-only">Location</dt>
                <MapPin size={15} aria-hidden="true" />
                <dd>{location}</dd>
              </div>
            </dl>
          </div>
          <ul className="mt-6 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li key={tag}>
                <Tag>{tag}</Tag>
              </li>
            ))}
          </ul>
        </GlassCard>
      </Reveal>

      <div ref={timelineRef} className="relative mt-10 pl-9 sm:ml-8 sm:pl-12">
        <span aria-hidden="true" className="absolute bottom-2 left-[7px] top-2 w-px bg-line/20" />
        <motion.span
          aria-hidden="true"
          style={{ scaleY }}
          className="absolute bottom-2 left-[6px] top-2 w-[3px] origin-top rounded-full bg-accent-gradient"
        />
        <ol className="space-y-9">
          {highlights.map((highlight) => (
            <Reveal as="li" key={highlight.title} x={28} y={0} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-9 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-accent bg-bg sm:-left-12"
              />
              <h4 className="font-display text-lg font-semibold leading-snug text-ink">
                {highlight.title}
              </h4>
              <p className="mt-2 max-w-[70ch] text-muted">{highlight.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </li>
  );
}

export default function Experience() {
  return (
    <Section id="experience" title={experience.title}>
      <ul className="space-y-16">
        {experience.roles.map((role) => (
          <Role key={`${role.company}-${role.role}`} {...role} />
        ))}
      </ul>
    </Section>
  );
}
