import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import { projects } from '../../data/portfolio';
import Button from '../ui/Button';
import ProjectArt from '../ui/ProjectArt';
import { RevealGroup, RevealItem } from '../ui/Reveal';
import Section from '../ui/Section';
import Tag from '../ui/Tag';
import TiltCard from '../ui/TiltCard';

function ProjectCard({ title, context, art, artLabels, description, tags, repoUrl, demoUrl }) {
  return (
    <TiltCard className="flex h-full flex-col">
      <div className="aspect-[20/11] overflow-hidden border-b border-line/15 bg-raised/40">
        <div className="h-full w-full transition-transform duration-700 ease-out-expo motion-safe:group-hover:scale-105">
          <ProjectArt kind={art} labels={artLabels} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <p className="font-mono text-xs text-accent">{context}</p>
        <h3 className="mt-2 text-xl font-semibold leading-snug text-ink sm:text-2xl">{title}</h3>
        <p className="mt-4 text-muted">{description}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li key={tag}>
              <Tag>{tag}</Tag>
            </li>
          ))}
        </ul>

        {/* Always visible so the Code link is never hidden from touch or
            keyboard users; on hover devices the row lifts as the card is hovered. */}
        {(repoUrl || demoUrl) && (
          <div className="relative z-20 mt-auto flex flex-wrap gap-3 pt-7 transition-transform duration-500 ease-out-expo group-focus-within:translate-y-0 group-hover:translate-y-0 motion-safe:[@media(hover:hover)]:translate-y-1.5">
            {repoUrl && (
              <Button href={repoUrl} external icon={FaGithub} aria-label={`Code for ${title} on GitHub`}>
                Code
              </Button>
            )}
            {demoUrl && (
              <Button
                href={demoUrl}
                external
                variant="secondary"
                icon={ExternalLink}
                aria-label={`Live demo of ${title}`}
              >
                Live demo
              </Button>
            )}
          </div>
        )}
      </div>
    </TiltCard>
  );
}

export default function Projects() {
  return (
    <Section id="projects" title={projects.title}>
      <RevealGroup as="ul" stagger={0.12} className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        {projects.items.map((project) => (
          <RevealItem as="li" key={project.title}>
            <ProjectCard {...project} />
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
