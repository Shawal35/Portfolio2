import { useEffect, useState } from 'react';
import { ArrowUpRight, Star } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import { github, links } from '../../data/portfolio';
import Button from '../ui/Button';
import GlassCard from '../ui/GlassCard';
import { Reveal, RevealGroup, RevealItem } from '../ui/Reveal';
import Section from '../ui/Section';

const API_URL = `https://api.github.com/users/${github.username}/repos?sort=updated&per_page=${github.perPage}`;
const CACHE_KEY = `github-repos:${github.username}`;

const LANGUAGE_COLORS = {
  Python: '#3572A5',
  'Jupyter Notebook': '#DA5B0B',
  JavaScript: '#F1E05A',
  TypeScript: '#3178C6',
  HTML: '#E34C26',
  CSS: '#663399',
  Java: '#B07219',
  'C++': '#F34B7D',
};

function readCache() {
  try {
    const cached = sessionStorage.getItem(CACHE_KEY);
    return cached ? JSON.parse(cached) : null;
  } catch {
    return null;
  }
}

function writeCache(repos) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(repos));
  } catch {
    // Storage unavailable: the list is simply fetched again next time.
  }
}

function RepoCard({ name, description, language, stars, url }) {
  return (
    <GlassCard interactive className="group flex h-full flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="break-all font-mono text-[15px] font-medium leading-snug text-ink">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="after:absolute after:inset-0 after:rounded-[inherit]"
          >
            {name}
          </a>
        </h3>
        <ArrowUpRight
          size={18}
          aria-hidden="true"
          className="shrink-0 text-muted transition duration-300 group-hover:text-accent motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
        />
      </div>
      {description && <p className="mt-3 line-clamp-3 text-sm text-muted">{description}</p>}
      <dl className="mt-auto flex items-center gap-5 pt-5 font-mono text-xs text-muted">
        {language && (
          <div className="flex items-center gap-2">
            <dt className="sr-only">Language</dt>
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full bg-accent"
              style={{ backgroundColor: LANGUAGE_COLORS[language] }}
            />
            <dd>{language}</dd>
          </div>
        )}
        <div className="flex items-center gap-1.5">
          <dt className="sr-only">Stars</dt>
          <Star size={13} aria-hidden="true" />
          <dd>{stars}</dd>
        </div>
      </dl>
    </GlassCard>
  );
}

function RepoSkeleton() {
  return (
    <GlassCard className="relative h-[168px] overflow-hidden p-5">
      <div className="h-4 w-2/3 rounded bg-line/15" />
      <div className="mt-5 h-3 w-full rounded bg-line/10" />
      <div className="mt-2.5 h-3 w-4/5 rounded bg-line/10" />
      <div className="mt-8 h-3 w-1/3 rounded bg-line/10" />
      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-line/10 to-transparent motion-safe:animate-shimmer" />
    </GlassCard>
  );
}

// Shown whenever the API fails, is rate limited or returns nothing, so the
// section never renders empty.
function FallbackCard() {
  return (
    <Reveal>
      <GlassCard interactive className="group flex items-center gap-5 p-6 sm:p-8">
        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
          <FaGithub size={24} aria-hidden="true" />
        </span>
        <a
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="font-display text-lg font-semibold text-ink after:absolute after:inset-0 after:rounded-[inherit] sm:text-xl"
        >
          {github.fallbackLabel}
        </a>
        <ArrowUpRight
          size={22}
          aria-hidden="true"
          className="ml-auto shrink-0 text-muted transition duration-300 group-hover:text-accent"
        />
      </GlassCard>
    </Reveal>
  );
}

export default function GithubActivity() {
  const [state, setState] = useState(() => {
    const cached = readCache();
    return cached ? { status: 'ready', repos: cached } : { status: 'loading', repos: [] };
  });

  useEffect(() => {
    if (state.status !== 'loading') return undefined;
    const controller = new AbortController();

    fetch(API_URL, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((response) => {
        if (!response.ok) throw new Error(`GitHub API responded with ${response.status}`);
        return response.json();
      })
      .then((data) => {
        const repos = data.map((repo) => ({
          id: repo.id,
          name: repo.name,
          description: repo.description,
          language: repo.language,
          stars: repo.stargazers_count,
          url: repo.html_url,
        }));
        if (repos.length === 0) throw new Error('No public repositories returned');
        writeCache(repos);
        setState({ status: 'ready', repos });
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setState({ status: 'error', repos: [] });
      });

    return () => controller.abort();
  }, [state.status]);

  return (
    <Section id="github" title={github.title} description={github.description}>
      {state.status === 'loading' && (
        // The bottom padding reserves the space of the button row shown once
        // loaded, so content below does not jump when the repositories arrive.
        <div role="status" className="grid gap-5 pb-[5.25rem] sm:grid-cols-2 lg:grid-cols-3">
          <span className="sr-only">Loading repositories from GitHub</span>
          {Array.from({ length: github.perPage }, (_, index) => (
            <RepoSkeleton key={index} />
          ))}
        </div>
      )}

      {state.status === 'error' && <FallbackCard />}

      {state.status === 'ready' && (
        <>
          <RevealGroup as="ul" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {state.repos.map((repo) => (
              <RevealItem as="li" key={repo.id}>
                <RepoCard {...repo} />
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal className="mt-10">
            <Button href={links.github} external variant="secondary" icon={FaGithub}>
              {github.fallbackLabel}
            </Button>
          </Reveal>
        </>
      )}
    </Section>
  );
}
