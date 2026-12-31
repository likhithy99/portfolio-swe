/*
  New GitHub projects show up on the site by themselves.

  When someone visits, the browser asks GitHub for Likhith's public repos.
  Any repo created on or after `githubAuto.since` that is not already in
  `projects` (matched by its GitHub link) becomes a project, newest first.
  Its README fills in the same parts as the hand written projects:
    tagline   the repo description on GitHub
    story     the first real paragraph of the README
    built     the bullet list under a "Features" or "Highlights" style heading
    stack     the repo language, its topics, and a "Tech stack" list if there is one
    images    screenshots in the README (badges are skipped)
  So a good README and description on GitHub make a good project here.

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
  default_branch?: string;
};

const auto = config.githubAuto;
const CACHE_KEY = `gh-projects-v2:${auto?.username}`;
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
      ? noDash(about)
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

export function pickRepos(repos: Repo[]): Repo[] {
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
    .sort((a, b) => b.created_at.localeCompare(a.created_at));
}

/* ---------- README reading ---------- */

const noDash = (t: string) => t.replace(/\s+[—–-]{1,2}\s+/g, ', ').replace(/[—–]/g, ' to ');
const plain = (t: string) =>
  noDash(
    t
      .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/<[^>]+>/g, '')
      .replace(/[*_`~]+/g, '')
      .replace(/:[a-z_]+:/g, '')
      .replace(/\s+/g, ' ')
      .trim(),
  );
const BADGE = /shields\.io|badge|badgen|travis-ci|circleci|codecov|\/workflows\/|vercel\.com\/button|deploy-button|forthebadge|skillicons|simpleicons|devicon/i;

export function readReadme(md: string, rawBase: string, repoUrl: string) {
  const text = md.replace(/<!--[\s\S]*?-->/g, '').replace(/```[\s\S]*?```/g, '');
  const lines = text.split(/\r?\n/);

  // Screenshots
  const images: { src: string; caption: string }[] = [];
  const addImg = (src: string, alt: string) => {
    if (!src || BADGE.test(src) || images.some((i) => i.src === src) || images.length >= 4) return;
    let url = src.trim();
    if (/^https:\/\/github\.com\/.+\/blob\//.test(url)) url = url.replace('/blob/', '/raw/');
    else if (!/^https?:\/\//.test(url)) url = new URL(url.replace(/^\.?\//, ''), rawBase).href;
    images.push({ src: url, caption: plain(alt) || 'From the README' });
  };
  for (const m of text.matchAll(/!\[([^\]]*)\]\(\s*([^)\s]+)[^)]*\)/g)) addImg(m[2], m[1]);
  for (const m of text.matchAll(/<img\b[^>]*>/gi)) {
    const src = /src=["']([^"']+)["']/i.exec(m[0])?.[1] ?? '';
    const alt = /alt=["']([^"']*)["']/i.exec(m[0])?.[1] ?? '';
    const w = Number(/width=["']?(\d+)/i.exec(m[0])?.[1] ?? 999);
    if (w >= 120) addImg(src, alt);
  }

  // Story: the first real paragraph or two
  const paras = text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter((p) => p && !/^(#|!\[|<|\||>|[-*+]\s|\d+\.\s|\[!\[)/.test(p))
    .map(plain)
    .filter((p) => p.length > 40 && !/^(table of contents|license|installation)/i.test(p));
  let story = paras[0] ?? '';
  if (paras[1] && story.length + paras[1].length < 520) story += ` ${paras[1]}`;

  // Lists, with the heading above each
  const lists: { heading: string; items: string[] }[] = [];
  let heading = '';
  let current: { heading: string; items: string[] } | null = null;
  for (const line of lines) {
    const h = /^#{1,6}\s+(.*)/.exec(line);
    if (h) {
      heading = plain(h[1]).toLowerCase();
      current = null;
      continue;
    }
    const item = /^\s{0,3}(?:[-*+]|\d+\.)\s+(.*)/.exec(line);
    if (item) {
      if (!current) lists.push((current = { heading, items: [] }));
      current.items.push(plain(item[1]));
    } else if (line.trim() && !/^\s{2,}/.test(line)) current = null;
  }
  const featureList =
    lists.find((l) => /feature|highlight|what it does|what i built|how it works|key|why|overview|learn/.test(l.heading)) ??
    lists.find((l) => !/install|setup|getting started|usage|requirement|prereq|run|license|contribut|content|stack|tech|built with|tools/.test(l.heading));
  const built = (featureList?.items ?? [])
    .filter((t) => t.length >= 12 && t.length <= 220 && !/^https?:/.test(t))
    .slice(0, 5)
    .map((t) => (/[.!?]$/.test(t) ? t : `${t}.`))
    .map((t) => t.charAt(0).toUpperCase() + t.slice(1));
  const stackList = lists.find((l) => /stack|tech|built with|tools|technolog/.test(l.heading));
  const stack = (stackList?.items ?? [])
    .map((t) => t.split(/[:(,]/)[0].trim())
    .filter((t) => t.length > 1 && t.length <= 24)
    .slice(0, 6);

  void repoUrl;
  return { story, built, stack, images };
}

async function withReadme(r: Repo): Promise<Project> {
  const base = toProject(r);
  const branch = r.default_branch || 'main';
  const rawBase = `https://raw.githubusercontent.com/${auto?.username}/${r.name}/${branch}/`;
  try {
    let res = await fetch(`${rawBase}README.md`);
    if (!res.ok) res = await fetch(`${rawBase}readme.md`);
    if (!res.ok) return base;
    const info = readReadme(await res.text(), rawBase, r.html_url);
    const stack = [...new Set([...base.stack, ...info.stack])].slice(0, 6);
    const about = r.description?.trim();
    return {
      ...base,
      tagline: about ? base.tagline : tagline(info.story),
      story: info.story || base.story,
      built: info.built.length ? info.built : undefined,
      stack,
      images: info.images.length ? info.images.map((i) => ({ ...i, fit: 'contain' as const })) : base.images,
    };
  } catch {
    return base;
  }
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
    const repos = pickRepos((await res.json()) as Repo[]).slice(0, 8);
    list = await Promise.all(repos.map(withReadme));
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
