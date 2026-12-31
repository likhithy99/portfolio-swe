/*
  New GitHub projects show up on the site by themselves.

  When someone visits, the browser asks GitHub for Likhith's public repos.
  Any repo created on or after `githubAuto.since` that is not already in
  `projects` (matched by its GitHub link) becomes a project card, newest first.

  To hide a repo, add the topic "portfolio-hide" to it on GitHub,
  or put its name in `githubAuto.exclude`.
  To show it properly, write it up in `projects`: the hand written version wins.
*/
import config from './portfolio.config';
import type { Project } from './types';

type Repo = {
  name: string;
  html_url: string;
  description: string | null;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  fork: boolean;
  archived: boolean;
  private: boolean;
  created_at: string;
  pushed_at: string;
};

const auto = config.githubAuto;
const CACHE_KEY = `gh-projects:${auto?.username}`;
const CACHE_MS = 60 * 60 * 1000;

const norm = (u?: string) => (u ?? '').toLowerCase().replace(/\/+$/, '');
const known = new Set(
  config.projects.flatMap((p) => [norm(p.github), norm(p.link?.href)]).filter((u) => u.includes('github.com')),
);

const pretty = (name: string) =>
  name
    .replace(/[-_.]+/g, ' ')
    .trim()
    .split(' ')
    .map((w) => (w === w.toLowerCase() ? w.charAt(0).toUpperCase() + w.slice(1) : w))
    .join(' ');

// First sentence of the description if it is short, else a plain line
const tagline = (about?: string) => {
  const first = about?.split(/(?<=[.!?])\s/)[0]?.trim();
  return first && first.length <= 60 ? first : 'Fresh off GitHub.';
};
const label = (t: string) => (t.length <= 3 ? t.toUpperCase() : t.replace(/-/g, ' '));

export function toProject(r: Repo): Project {
  const live = r.homepage && /^https?:\/\//.test(r.homepage) ? r.homepage : '';
  const about = r.description?.trim();
  const stack = [r.language, ...(r.topics ?? []).filter((t) => t !== 'portfolio').map(label)]
    .filter((s): s is string => !!s)
    .slice(0, 5);
  return {
    title: pretty(r.name),
    tagline: tagline(about),
    description: about ?? '',
    story: about
      ? `${about} This one is brand new, so the README on GitHub has the full story.`
      : 'A brand new project, straight from GitHub. The README there has the full story.',
    stack,
    status: live ? 'Live' : 'New',
    link: live ? { label: 'Open the live app', href: live } : { label: 'View on GitHub', href: r.html_url },
    github: r.html_url,
    images: [
      {
        src: `https://opengraph.githubassets.com/${encodeURIComponent(r.pushed_at)}/${auto?.username}/${r.name}`,
        caption: 'Preview from GitHub',
      },
    ],
  };
}

export function pickRepos(repos: Repo[]): Project[] {
  if (!auto) return [];
  const since = new Date(auto.since).getTime();
  const skip = new Set((auto.exclude ?? []).map((n) => n.toLowerCase()));
  return repos
    .filter(
      (r) =>
        !r.fork &&
        !r.archived &&
        !r.private &&
        new Date(r.created_at).getTime() >= since &&
        !skip.has(r.name.toLowerCase()) &&
        r.name.toLowerCase() !== auto.username.toLowerCase() &&
        !r.name.toLowerCase().endsWith('.github.io') &&
        !(r.topics ?? []).includes('portfolio-hide') &&
        !known.has(norm(r.html_url)),
    )
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .map(toProject);
}

/* A tiny store so React and the chatbot share one list */
let list: Project[] = [];
let combined: Project[] = config.projects;
let started = false;
const listeners = new Set<() => void>();

function readCache(): Project[] | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const { at, items } = JSON.parse(raw) as { at: number; items: Project[] };
    return Date.now() - at < CACHE_MS ? items : null;
  } catch {
    return null;
  }
}

async function load() {
  if (!auto) return;
  const cached = readCache();
  if (cached) {
    list = cached;
    combined = [...list, ...config.projects];
    listeners.forEach((l) => l());
    return;
  }
  try {
    const res = await fetch(`https://api.github.com/users/${auto.username}/repos?per_page=100&sort=created&type=owner`, {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!res.ok) return;
    list = pickRepos((await res.json()) as Repo[]);
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), items: list }));
    } catch {
      /* storage full or blocked: fine */
    }
    combined = [...list, ...config.projects];
    listeners.forEach((l) => l());
  } catch {
    /* offline or rate limited: the hand written projects still show */
  }
}

export const githubProjects = () => list;
export const allProjects = () => combined;

export function subscribeGithub(fn: () => void) {
  listeners.add(fn);
  if (!started) {
    started = true;
    void load();
  }
  return () => {
    listeners.delete(fn);
  };
}
