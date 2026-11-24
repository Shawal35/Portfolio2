import { about } from '../../data/portfolio';
import { cn } from '../ui/cn';
import Counter from '../ui/Counter';
import GlassCard from '../ui/GlassCard';
import { uiIcons } from '../ui/iconMap';
import { Reveal, RevealGroup, RevealItem } from '../ui/Reveal';
import Section from '../ui/Section';

function Fact({ icon, counter, value, label }) {
  const Icon = uiIcons[icon];

  return (
    <GlassCard interactive className="h-full p-5">
      {Icon && (
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
          <Icon size={20} aria-hidden="true" />
        </span>
      )}
      <p className="mt-4 font-display text-xl font-semibold leading-tight text-ink">
        {counter ? <Counter {...counter} /> : value}
      </p>
      <p className="mt-1.5 text-sm leading-snug text-muted">{label}</p>
    </GlassCard>
  );
}

export default function About() {
  return (
    <Section id="about" title={about.title}>
      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="max-w-[68ch] space-y-5 lg:col-span-7">
          {about.paragraphs.map((paragraph, index) => (
            <p key={paragraph} className={cn(index === 0 ? 'text-lead text-ink' : 'text-muted')}>
              {paragraph}
            </p>
          ))}
        </Reveal>

        <RevealGroup
          as="ul"
          className="grid gap-4 self-start min-[420px]:grid-cols-2 lg:col-span-5"
        >
          {about.facts.map((fact) => (
            <RevealItem as="li" key={fact.label}>
              <Fact {...fact} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
