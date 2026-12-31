import config from './portfolio.config';
import type { Element } from './types';

// Where each tool shows up on this page: jobs first, then projects
const ALIASES: Record<string, string[]> = {
  LLMs: ['llm'],
  'AI Agents': ['agent'],
  'Node.js': ['node.js', 'node'],
  'Next.js': ['next.js'],
  'GitHub Actions': ['github actions'],
  sklearn: ['sklearn', 'scikit'],
  Kubernetes: ['kubernetes', 'k8s'],
  PostgreSQL: ['postgresql', 'postgres'],
};
const escape = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export function usedIn(el: Element): string[] {
  const terms = ALIASES[el.name] ?? [el.name.toLowerCase()];
  const inStack = (stack?: string[]) => !!stack?.some((s) => s.toLowerCase() === el.name.toLowerCase());
  const inText = (text: string) =>
    el.name.length > 2 && terms.some((t) => new RegExp(`(^|[^a-z0-9])${escape(t)}([^a-z0-9]|$)`, 'i').test(text));
  const jobs = (config.experience?.jobs ?? [])
    .filter((j) => inStack(j.stack) || inText([j.summary ?? '', ...j.highlights].join(' ')))
    .map((j) => j.company);
  const projects = config.projects
    .filter((p) => inStack(p.stack) || inText([p.description, p.story ?? '', ...(p.built ?? [])].join(' ')))
    .map((p) => p.title);
  return [...new Set([...jobs, ...(el.usedAt ?? []), ...projects])];
}
