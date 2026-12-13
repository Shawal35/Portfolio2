import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Award, BookMarked, BookOpen, CalendarDays, Code2, GitFork, History, Star } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import { github, links, projects, site } from '../../data/portfolio';
import Button from '../ui/Button';
import { cn, EASE } from '../ui/cn';
import Counter from '../ui/Counter';
import GlassCard from '../ui/GlassCard';
import { Reveal, RevealGroup, RevealItem } from '../ui/Reveal';
import Section from '../ui/Section';

const API = 'https://api.github.com';
const PROFILE_URL = `${API}/users/${github.username}`;
const REPOS_URL = `${API}/users/${github.username}/repos?sort=pushed&per_page=100`;
const CACHE_KEY = `github:v4:${github.username}`;
const ACTIVE_DAYS = 30; // a push within this window shows the "active" pulse

const LANGUAGE_COLORS = {
  Python: '#3572A5',
  'Jupyter Notebook': '#DA5B0B',
  JavaScript: '#F1E05A',
  TypeScript: '#3178C6',
  HTML: '#E34C26',
  CSS: '#663399',
  SCSS: '#C6538C',
  Java: '#B07219',
  Kotlin: '#A97BFF',
  'C++': '#F34B7D',
  C: '#555555',
  'C#': '#178600',
  Go: '#00ADD8',
  Rust: '#DEA584',
  PHP: '#4F5D95',
  Shell: '#89E051',
  Dart: '#00B4AB',
  Swift: '#F05138',
  Vue: '#41B883',
  R: '#198CE7',
  Dockerfile: '#384D54',
};
const ACCENT = 'rgb(var(--c-accent))';
const OTHER = 'rgb(var(--c-line) / 0.5)';
const languageColor = (language) => LANGUAGE_COLORS[language] ?? ACCENT;

const relativeTime = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
const TIME_UNITS = [
  ['year', 31536000],
  ['month', 2592000],
  ['week', 604800],
  ['day', 86400],
  ['hour', 3600],
  ['minute', 60],
];

function timeAgo(iso) {
  const seconds = (new Date(iso).getTime() - Date.now()) / 1000;
  for (const [unit, size] of TIME_UNITS) {
    if (Math.abs(seconds) >= size) return relativeTime.format(Math.round(seconds / size), unit);
  }
  return 'just now';
}

// Repositories that back a project card get that project's label, for example
// "Final Year Project", taken from `projects.items` in the data file.
const repoName = (url) => url.replace(/\/+$/, '').split('/').pop().toLowerCase();
const PROJECT_LABELS = new Map(
  projects.items.filter((project) => project.repoUrl).map((project) => [repoName(project.repoUrl), project.context]),
);

const daysSince = (iso) => (Date.now() - new Date(iso).getTime()) / 86400000;

function readCache() {
  try {
    const cached = sessionStorage.getItem(CACHE_KEY);
    return cached ? JSON.parse(cached) : null;
  } catch {
    return null;
  }
}

function writeCache(data) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(data));
  } catch {
    // Storage unavailable: the data is simply fetched again next time.
  }
}

async function getJson(url, signal) {
  const response = await fetch(url, { signal, headers: { Accept: 'application/vnd.github+json' } });
  if (!response.ok) throw new Error(`GitHub API responded with ${response.status}`);
  return response.json();
}

// Share of repositories per primary language: the top four plus "Other".
function languageBreakdown(repos) {
  const counts = new Map();
  repos.forEach(({ language }) => {
    if (language) counts.set(language, (counts.get(language) ?? 0) + 1);
  });
  const total = [...counts.values()].reduce((sum, count) => sum + count, 0);
  if (total === 0) return [];
  const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  const top = sorted.slice(0, 4).map(([name, count]) => ({ name, share: count / total, color: languageColor(name) }));
  const rest = sorted.slice(4).reduce((sum, [, count]) => sum + count, 0);
  if (rest > 0) top.push({ name: 'Other', share: rest / total, color: OTHER });
  return top;
}

// Keeps only what the UI needs, so the session cache stays small.
function summarize(rawRepos, rawProfile) {
  const all = rawRepos
    .map((repo) => ({
      id: repo.id,
      name: repo.name,
      description: repo.description,
      language: repo.language,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      topics: (repo.topics ?? []).slice(0, 3),
      url: repo.html_url,
      pushedAt: repo.pushed_at,
      fork: repo.fork,
    }))
    .sort((a, b) => new Date(b.pushedAt) - new Date(a.pushedAt));
  const own = all.filter((repo) => !repo.fork);
  const pool = own.length > 0 ? own : all;
  // Hand-picked repositories in the configured order, else the latest pushed.
  const byName = new Map(all.map((repo) => [repo.name.toLowerCase(), repo]));
  const featured = github.featured.map((name) => byName.get(name.toLowerCase())).filter(Boolean);

  return {
    profile: rawProfile && {
      name: rawProfile.name,
      login: rawProfile.login,
      avatar: rawProfile.avatar_url,
      bio: rawProfile.bio,
      url: rawProfile.html_url,
    },
    stats: {
      repos: rawProfile?.public_repos ?? pool.length,
      languages: new Set(pool.map((repo) => repo.language).filter(Boolean)).size,
      stars: pool.reduce((sum, repo) => sum + repo.stars, 0),
      years: rawProfile?.created_at ? Math.floor(daysSince(rawProfile.created_at) / 365) : 0,
      lastPush: pool[0]?.pushedAt ?? null,
    },
    languages: languageBreakdown(pool),
    latestId: pool[0]?.id ?? null,
    repos: (featured.length > 0 ? featured : pool).slice(0, github.perPage),
  };
}

// Same shape as the API responses, built from `github.fallback` in the data
// file, so a failed request still renders the full section.
function fallbackData() {
  const repos = github.fallback.repos.map((repo) => ({
    id: repo.name,
    name: repo.name,
    description: repo.description,
    language: repo.language,
    stargazers_count: 0,
    forks_count: 0,
    topics: [],
    html_url: `https://github.com/${github.username}/${repo.name}`,
    pushed_at: null,
    fork: false,
  }));
  const data = summarize(repos, {
    name: site.shortName,
    login: github.username,
    avatar_url: `https://github.com/${github.username}.png`,
    bio: null,
    public_repos: github.fallback.publicRepos,
    html_url: links.github,
    created_at: null,
  });
  return { ...data, latestId: null };
}

// --- Profile panel ----------------------------------------------------------

function Avatar({ src, active }) {
  return (
    <span className="relative shrink-0 rounded-full bg-accent-gradient p-[2px] shadow-button">
      {src ? (
        <img
          src={src}
          alt=""
          width="64"
          height="64"
          loading="lazy"
          className="h-16 w-16 rounded-full bg-surface object-cover"
        />
      ) : (
        <span className="grid h-16 w-16 place-items-center rounded-full bg-surface font-display text-xl font-semibold">
          <span className="text-gradient">{site.initials}</span>
        </span>
      )}
      {active && (
        <span aria-hidden="true" className="absolute bottom-0.5 right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-500 ring-[3px] ring-surface" />
      )}
    </span>
  );
}

function Stat({ icon: Icon, label, value, suffix }) {
  return (
    <div className="flex flex-col-reverse items-center gap-1 rounded-xl border border-line/10 bg-raised/40 px-2 py-3.5 text-center">
      <dt className="flex items-center gap-1 font-mono text-[11px] text-muted">
        <Icon size={12} aria-hidden="true" />
        {label}
      </dt>
      <dd className="font-display text-2xl font-semibold leading-none text-ink">
        <Counter value={value} suffix={suffix} />
      </dd>
    </div>
  );
}

function LanguageBar({ languages }) {
  if (languages.length === 0) return null;
  const summary = languages.map(({ name, share }) => `${name} ${Math.round(share * 100)}%`).join(', ');

  return (
    <div className="mt-7">
      <p className="font-mono text-xs text-muted">Languages by repository</p>
      <motion.div
        role="img"
        aria-label={`Languages by repository: ${summary}`}
        className="mt-3 flex h-2.5 gap-[3px] overflow-hidden rounded-full"
        initial={{ clipPath: 'inset(0 100% 0 0 round 999px)' }}
        whileInView={{ clipPath: 'inset(0 0% 0 0 round 999px)' }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, delay: 0.2, ease: EASE }}
      >
        {languages.map(({ name, share, color }) => (
          <span key={name} className="h-full first:rounded-l-full last:rounded-r-full" style={{ width: `${share * 100}%`, backgroundColor: color }} />
        ))}
      </motion.div>
      <ul aria-hidden="true" className="mt-3.5 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs">
        {languages.map(({ name, share, color }) => (
          <li key={name} className="flex items-center gap-2">
            <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: color }} />
            <span className="text-ink/90">{name}</span>
            <span className="text-muted">{Math.round(share * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProfilePanel({ profile, stats, languages }) {
  const url = profile?.url || links.github;
  const active = stats.lastPush && daysSince(stats.lastPush) <= ACTIVE_DAYS;
  // Zero stars reads as a negative signal, so show account age until stars exist.
  let third = null;
  if (stats.stars > 0) third = { icon: Star, label: 'Stars', value: stats.stars };
  else if (stats.years > 0) third = { icon: CalendarDays, label: 'Years', value: stats.years, suffix: '+' };

  return (
    <GlassCard className="flex h-full flex-col overflow-hidden p-6 sm:p-7">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-br from-accent/20 via-accent2/10 to-transparent [mask-image:linear-gradient(#000_40%,transparent)]"
      />

      <div className="relative flex flex-1 flex-col">
        <div className="flex items-center gap-4">
          <Avatar src={profile?.avatar} active={active} />
          <div className="min-w-0">
            <p className="truncate font-display text-lg font-semibold text-ink">{profile?.name || site.name}</p>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm text-muted transition-colors hover:text-accent"
            >
              @{profile?.login || github.username}
            </a>
          </div>
        </div>

        {profile?.bio && <p className="mt-5 text-sm leading-relaxed text-muted">{profile.bio}</p>}

        <dl className={cn('mt-6 grid gap-2.5', third ? 'grid-cols-3' : 'grid-cols-2')}>
          <Stat icon={BookOpen} label="Repos" value={stats.repos} />
          <Stat icon={Code2} label="Languages" value={stats.languages} />
          {third && <Stat {...third} />}
        </dl>

        <LanguageBar languages={languages} />

        {stats.lastPush && (
          <p className="mt-6 flex items-center gap-2.5 rounded-xl border border-line/10 bg-raised/40 px-3.5 py-2.5 font-mono text-xs text-muted">
            <span className="relative flex h-2 w-2 shrink-0">
              {active && <span className="absolute inset-0 rounded-full bg-emerald-500 motion-safe:animate-ping" />}
              <span className={cn('relative h-2 w-2 rounded-full', active ? 'bg-emerald-500' : 'bg-line/50')} />
            </span>
            Last push <span className="text-ink">{timeAgo(stats.lastPush)}</span>
          </p>
        )}

        <div className="mt-auto pt-6">
          <Button href={url} external icon={FaGithub} className="w-full">
            {github.followLabel}
          </Button>
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group/all mt-3 flex min-h-[40px] items-center justify-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-accent"
          >
            {github.allReposLabel}
            {stats.repos > 0 && <span className="font-mono text-xs">({stats.repos})</span>}
            <ArrowRight
              size={15}
              aria-hidden="true"
              className="transition-transform duration-300 motion-safe:group-hover/all:translate-x-1"
            />
          </a>
        </div>
      </div>
    </GlassCard>
  );
}

// --- Repository cards -------------------------------------------------------

function RepoCard({ name, description, language, stars, forks, topics, url, pushedAt, latest }) {
  const label = PROJECT_LABELS.get(name.toLowerCase());

  return (
    <GlassCard
      interactive
      className="group isolate flex h-full flex-col overflow-hidden p-6"
      style={{ '--lang': languageColor(language) }}
    >
      {/* Language-coloured top edge and a soft glow that wakes up on hover. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-[var(--lang)] to-transparent opacity-80"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 -z-10 h-52 w-52 rounded-full opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: 'color-mix(in srgb, var(--lang) 40%, transparent)' }}
      />

      <div className="flex items-start gap-3">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line/15 bg-raised/60 text-muted transition-colors duration-300 group-hover:border-[var(--lang)] group-hover:text-ink">
          <BookMarked size={17} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-2 font-mono text-[11px] leading-5 text-muted">
            {github.username} /
            {label && (
              <span className="inline-flex items-center gap-1 rounded-full border border-accent/30 bg-accent/10 px-1.5 text-[10px] leading-4 text-accent">
                <Award size={10} aria-hidden="true" />
                {label}
              </span>
            )}
            {latest && !label && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-1.5 text-[10px] leading-4 text-emerald-500">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inset-0 rounded-full bg-emerald-500 motion-safe:animate-ping" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </span>
                latest push
              </span>
            )}
          </p>
          <h3 className="mt-0.5 break-words font-mono text-base font-semibold leading-snug text-ink">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="after:absolute after:inset-0 after:rounded-[inherit]"
            >
              {name}
            </a>
          </h3>
        </div>
        <ArrowUpRight
          size={18}
          aria-hidden="true"
          className="shrink-0 text-muted transition duration-300 group-hover:text-accent motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
        />
      </div>

      {description && <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-muted">{description}</p>}

      {topics.length > 0 && (
        <ul className="mt-3.5 flex flex-wrap gap-1.5">
          {topics.map((topic) => (
            <li key={topic} className="rounded-full bg-accent/10 px-2 py-0.5 font-mono text-[11px] leading-4 text-accent">
              #{topic}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto pt-5">
        <dl className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line/10 pt-4 font-mono text-xs text-muted">
          {language && (
            <div className="flex items-center gap-1.5">
              <dt className="sr-only">Language</dt>
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: 'var(--lang)' }} />
              <dd className="text-ink/90">{language}</dd>
            </div>
          )}
          {stars > 0 && (
            <div className="flex items-center gap-1">
              <dt className="sr-only">Stars</dt>
              <Star size={13} aria-hidden="true" />
              <dd>{stars}</dd>
            </div>
          )}
          {forks > 0 && (
            <div className="flex items-center gap-1">
              <dt className="sr-only">Forks</dt>
              <GitFork size={13} aria-hidden="true" />
              <dd>{forks}</dd>
            </div>
          )}
          {pushedAt && (
            <div className="ml-auto flex items-center gap-1">
              <dt className="sr-only">Last updated</dt>
              <History size={13} aria-hidden="true" />
              <dd>{timeAgo(pushedAt)}</dd>
            </div>
          )}
        </dl>
      </div>
    </GlassCard>
  );
}

// --- Loading and error states -----------------------------------------------

function Shimmer() {
  return (
    <span
      aria-hidden="true"
      className="absolute inset-0 bg-gradient-to-r from-transparent via-line/10 to-transparent motion-safe:animate-shimmer"
    />
  );
}

function ProfileSkeleton() {
  return (
    <GlassCard className="h-full overflow-hidden p-6 sm:p-7">
      <div className="flex items-center gap-4">
        <div className="h-[68px] w-[68px] rounded-full bg-line/15" />
        <div className="flex-1 space-y-2.5">
          <div className="h-4 w-2/3 rounded bg-line/15" />
          <div className="h-3 w-1/3 rounded bg-line/10" />
        </div>
      </div>
      <div className="mt-7 grid grid-cols-3 gap-2.5">
        {[0, 1, 2].map((index) => (
          <div key={index} className="h-[74px] rounded-xl bg-line/10" />
        ))}
      </div>
      <div className="mt-7 h-2.5 rounded-full bg-line/10" />
      <div className="mt-4 h-12 rounded-xl bg-line/10" />
      <div className="mt-6 h-11 rounded-full bg-line/15" />
      <Shimmer />
    </GlassCard>
  );
}

function RepoSkeleton() {
  return (
    <GlassCard className="h-full min-h-[212px] overflow-hidden p-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-line/15" />
        <div className="flex-1 space-y-2">
          <div className="h-3 w-1/4 rounded bg-line/10" />
          <div className="h-4 w-2/3 rounded bg-line/15" />
        </div>
      </div>
      <div className="mt-5 h-3 w-full rounded bg-line/10" />
      <div className="mt-2.5 h-3 w-4/5 rounded bg-line/10" />
      <div className="mt-10 h-3 w-1/2 rounded bg-line/10" />
      <Shimmer />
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
    return cached ? { status: 'ready', data: cached } : { status: 'loading', data: null };
  });

  useEffect(() => {
    if (state.status !== 'loading') return undefined;
    const controller = new AbortController();

    // The profile only adds the avatar, bio and follower count, so the section
    // still renders from the repositories alone if that request fails.
    Promise.allSettled([getJson(PROFILE_URL, controller.signal), getJson(REPOS_URL, controller.signal)])
      .then(([profile, repos]) => {
        if (controller.signal.aborted) return;
        if (repos.status !== 'fulfilled' || !Array.isArray(repos.value) || repos.value.length === 0) {
          throw new Error('No public repositories returned');
        }
        const data = summarize(repos.value, profile.status === 'fulfilled' ? profile.value : null);
        writeCache(data);
        setState({ status: 'ready', data });
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        // Not cached, so the live data is tried again on the next visit.
        if (github.fallback?.repos?.length) setState({ status: 'ready', data: fallbackData() });
        else setState({ status: 'error', data: null });
      });

    return () => controller.abort();
  }, [state.status]);

  return (
    <Section id="github" title={github.title} description={github.description}>
      {state.status === 'loading' && (
        <div role="status" className="grid gap-5 lg:grid-cols-12">
          <span className="sr-only">Loading repositories from GitHub</span>
          <div className="lg:col-span-4">
            <ProfileSkeleton />
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8 lg:auto-rows-fr">
            {Array.from({ length: github.perPage }, (_, index) => (
              <RepoSkeleton key={index} />
            ))}
          </div>
        </div>
      )}

      {state.status === 'error' && <FallbackCard />}

      {state.status === 'ready' && (
        // Both columns stretch to the taller one, and the repository rows share
        // that height equally, so the cards line up with the profile panel.
        <div className="grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <ProfilePanel {...state.data} />
          </Reveal>
          <RevealGroup as="ul" className="grid gap-5 sm:grid-cols-2 lg:col-span-8 lg:auto-rows-fr">
            {state.data.repos.map((repo) => (
              <RevealItem as="li" key={repo.id}>
                <RepoCard {...repo} latest={repo.id === state.data.latestId} />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      )}
    </Section>
  );
}
