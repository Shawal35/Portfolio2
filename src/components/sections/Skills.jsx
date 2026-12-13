import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { skills } from '../../data/portfolio';
import { cn } from '../ui/cn';
import GlassCard from '../ui/GlassCard';
import { skillIcons, uiIcons } from '../ui/iconMap';
import Marquee from '../ui/Marquee';
import { Reveal, RevealGroup, RevealItem } from '../ui/Reveal';
import Section from '../ui/Section';
import SkillVisual from '../ui/SkillVisuals';

const PRODUCTION = new Set(skills.production);

// Bento spans on the 12-column grid (md and up). The hero card spans two rows
// at large widths so the two `half` cards stack beside it.
const SIZE_CLASSES = {
  hero: 'md:col-span-12 lg:col-span-7 lg:row-span-2',
  half: 'md:col-span-6 lg:col-span-5',
  third: 'md:col-span-4',
};

function ShippedDot({ className }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_rgb(var(--c-accent)/0.9)] ring-2 ring-surface',
        className,
      )}
    />
  );
}

function SkillChip({ name }) {
  const Icon = skillIcons[name];
  const shipped = PRODUCTION.has(name);

  return (
    <span
      className={cn(
        'relative inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-xs leading-5 transition-colors duration-300 hover:border-accent/60 hover:text-ink',
        shipped ? 'border-accent/25 bg-accent/[0.07] text-ink' : 'border-line/15 bg-raised/50 text-muted',
      )}
    >
      {Icon && (
        <Icon size={13} aria-hidden="true" className={cn('shrink-0', shipped ? 'text-accent' : 'text-muted')} />
      )}
      {name}
      {shipped && (
        <>
          <ShippedDot className="absolute -right-1 -top-1" />
          <span className="sr-only"> (shipped to production)</span>
        </>
      )}
    </span>
  );
}

function CardShell({ className, children }) {
  return (
    <GlassCard interactive className={cn('group h-full', className)}>
      {children}
    </GlassCard>
  );
}

function SkillCard({ icon, title, proof, items, size, visual }) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '120px 0px' });
  const Icon = uiIcons[icon];
  const hero = size === 'hero';

  return (
    <CardShell>
      <div
        ref={ref}
        className={cn('relative flex h-full flex-col', hero ? 'p-6 sm:p-7' : 'p-5 sm:p-6', !inView && 'pause-anim')}
      >
        <div className="flex items-start gap-3.5">
          {Icon && (
            <span
              className={cn(
                'inline-flex shrink-0 items-center justify-center rounded-xl',
                hero
                  ? 'h-12 w-12 bg-accent-gradient text-on-accent shadow-button'
                  : 'h-10 w-10 bg-accent/10 text-accent ring-1 ring-accent/20',
              )}
            >
              <Icon size={hero ? 22 : 19} aria-hidden="true" />
            </span>
          )}
          <div className="min-w-0">
            <h3 className={cn('font-semibold leading-snug text-ink', hero ? 'text-xl sm:text-2xl' : 'text-lg')}>
              {title}
            </h3>
            {proof && <p className="mt-1 text-sm leading-relaxed text-muted">{proof}</p>}
          </div>
        </div>

        <SkillVisual kind={visual} active={inView} className={cn('mt-5', hero && 'min-h-[300px] flex-1')} />

        <ul className="mt-5 flex flex-wrap gap-2">
          {items.map((item) => (
            <li key={item}>
              <SkillChip name={item} />
            </li>
          ))}
        </ul>
      </div>
    </CardShell>
  );
}

function ToolTile({ name }) {
  const Icon = skillIcons[name];
  const shipped = PRODUCTION.has(name);

  return (
    <span className="group/tile relative flex w-[4.75rem] flex-col items-center gap-2 rounded-xl border border-line/15 bg-raised/40 px-1.5 pb-2.5 pt-3.5 text-center transition duration-300 ease-out-expo hover:border-accent/50 hover:bg-raised/80">
      {Icon ? (
        <Icon
          size={24}
          aria-hidden="true"
          className="text-muted transition-colors duration-300 group-hover/tile:text-accent"
        />
      ) : (
        <span aria-hidden="true" className="font-mono text-sm font-semibold leading-6 text-muted">
          {name.slice(0, 3)}
        </span>
      )}
      <span className="font-mono text-[11px] leading-4 text-muted transition-colors group-hover/tile:text-ink">
        {name}
      </span>
      {shipped && (
        <>
          <ShippedDot className="absolute -right-1 -top-1" />
          <span className="sr-only"> (shipped to production)</span>
        </>
      )}
    </span>
  );
}

function Toolbelt({ groups }) {
  return (
    <CardShell>
      <div className="relative grid gap-7 p-5 sm:p-6 md:grid-cols-2 md:gap-0 md:divide-x md:divide-line/10">
        {groups.map(({ icon, title, items }, index) => {
          const Icon = uiIcons[icon];
          return (
            <div key={title} className={cn(index > 0 && 'md:pl-7', index < groups.length - 1 && 'md:pr-7')}>
              <div className="flex items-center gap-2.5">
                {Icon && (
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 text-accent ring-1 ring-accent/20">
                    <Icon size={16} aria-hidden="true" />
                  </span>
                )}
                <h3 className="text-base font-semibold text-ink">{title}</h3>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <ToolTile name={item} />
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </CardShell>
  );
}

export default function Skills() {
  const bento = skills.groups.filter((group) => group.size !== 'tools');
  const tools = skills.groups.filter((group) => group.size === 'tools');
  const skillCount = new Set(skills.groups.flatMap((group) => group.items)).size;

  return (
    <Section id="skills" title={skills.title} description={skills.description}>
      <Reveal className="mb-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 font-mono text-xs text-muted">
        <p>
          <span className="text-ink">{skills.groups.length}</span> domains{' '}
          <span className="text-line/50">/</span> <span className="text-ink">{skillCount}</span> skills
        </p>
        <p className="flex items-center gap-2.5">
          <ShippedDot className="ring-0" />
          {skills.legend}
        </p>
      </Reveal>

      <RevealGroup as="ul" stagger={0.07} className="grid gap-5 md:grid-cols-12">
        {bento.map((group) => (
          <RevealItem as="li" key={group.title} className={SIZE_CLASSES[group.size] ?? 'md:col-span-6'}>
            <SkillCard {...group} />
          </RevealItem>
        ))}
        {tools.length > 0 && (
          <RevealItem as="li" className="md:col-span-12">
            <Toolbelt groups={tools} />
          </RevealItem>
        )}
      </RevealGroup>

      <Marquee items={skills.marquee} />
    </Section>
  );
}
