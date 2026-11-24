import { skills } from '../../data/portfolio';
import { cn } from '../ui/cn';
import GlassCard from '../ui/GlassCard';
import { uiIcons } from '../ui/iconMap';
import Marquee from '../ui/Marquee';
import { RevealGroup, RevealItem } from '../ui/Reveal';
import Section from '../ui/Section';
import Tag from '../ui/Tag';

function SkillCard({ icon, title, items, featured = false }) {
  const Icon = uiIcons[icon];

  return (
    <GlassCard interactive className={cn('h-full', featured ? 'p-6 sm:p-7' : 'p-5')}>
      <div className="flex items-center gap-3">
        {Icon && (
          <span
            className={cn(
              'inline-flex shrink-0 items-center justify-center rounded-xl',
              featured
                ? 'h-11 w-11 bg-accent-gradient text-on-accent'
                : 'h-9 w-9 bg-accent/10 text-accent',
            )}
          >
            <Icon size={featured ? 22 : 18} aria-hidden="true" />
          </span>
        )}
        <h3 className={cn('font-semibold text-ink', featured ? 'text-xl' : 'text-base')}>
          {title}
        </h3>
      </div>
      <RevealGroup as="ul" stagger={0.035} delay={0.15} className="mt-5 flex flex-wrap gap-2">
        {items.map((item) => (
          <RevealItem as="li" key={item} y={8}>
            <Tag>{item}</Tag>
          </RevealItem>
        ))}
      </RevealGroup>
    </GlassCard>
  );
}

// Supporting cards sit two to a row on tablets and three to a row (on a
// six-column grid) at large widths. A shorter last row is stretched so it
// still fills the full width.
function supportingSpan(index, total) {
  const oddOneOut = total % 2 === 1 && index === total - 1 ? 'sm:col-span-2 ' : '';
  const leftover = total % 3;
  if (leftover === 0 || index < total - leftover) return `${oddOneOut}lg:col-span-2`;
  return `${oddOneOut}${leftover === 2 ? 'lg:col-span-3' : 'lg:col-span-6'}`;
}

function SkillGrid({ groups, className, itemClassName }) {
  return (
    <RevealGroup as="ul" className={cn('grid gap-5', className)}>
      {groups.map((group, index) => (
        <RevealItem as="li" key={group.title} className={itemClassName?.(index, groups.length)}>
          <SkillCard {...group} />
        </RevealItem>
      ))}
    </RevealGroup>
  );
}

export default function Skills() {
  const featured = skills.groups.filter((group) => group.featured);
  const supporting = skills.groups.filter((group) => !group.featured);

  return (
    <Section id="skills" title={skills.title}>
      <SkillGrid groups={featured} className="lg:grid-cols-3" />
      <SkillGrid
        groups={supporting}
        className="mt-5 sm:grid-cols-2 lg:grid-cols-6"
        itemClassName={supportingSpan}
      />
      <Marquee items={skills.marquee} />
    </Section>
  );
}
