/*
  A tiny chatbot that answers only from portfolio.config.ts.
  No AI service, no guessing: if the answer is not on this site,
  it points people to Likhith directly.
*/
import config from './portfolio.config';
import type { Element, Job, Project } from './types';
import { usedIn } from './usage';
import { allProjects } from './github';

export type BotLink = { label: string; href: string };
export type BotReply = { text: string; bullets?: string[]; links?: BotLink[]; suggest?: string[] };

const NAME = 'Likhith';
const { experience, skills, certifications, contact, about, moments } = config;
const jobs: Job[] = experience?.jobs ?? [];
const education = experience?.education ?? [];

const words = (t: string) => t.toLowerCase().replace(/[^a-z0-9&.+# ]/g, ' ');
const has = (q: string, ...terms: string[]) =>
  terms.some((t) => new RegExp(`(^|[^a-z0-9])${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z0-9]|$)`).test(q));

const linkOf = (label: string) => contact.links.find((l) => l.label === label);
const mail: BotLink = { label: `Email ${contact.email}`, href: `mailto:${contact.email}` };
const contactLinks = (): BotLink[] => [mail, ...contact.links.filter((l) => l.label !== 'GitHub').map(({ label, href }) => ({ label, href }))];

// Site copy is written by Likhith in first person; quote it rather than rewrite it
const voice = (t: string) => (/(^|[^a-z])(i|i'm|i've|my|me)([^a-z]|$)/i.test(t) ? `In his words: "${t.trim()}"` : t);

const dates = (j: Job) => `${j.start} to ${j.end}`;

// Names people might type for each company
const COMPANY_ALIASES: Record<string, string[]> = {
  'Ipser Labs': ['ipser'],
  'Globus Medical': ['globus'],
  Infosys: ['infosys'],
  'InMovidu Technology': ['inmovidu', 'movidu'],
  'Larsen & Toubro': ['larsen', 'l&t', 'lnt', 'l and t', 'toubro'],
};

// Extra names for projects, on top of their titles
const PROJECT_ALIASES: Record<string, string[]> = {
  AutoLearn: ['autolearn', 'auto learn', '101m', 'trained from scratch', 'own model'],
  TalentPulse: ['talentpulse', 'talent pulse', 'attrition'],
  'Portfolio AI Assistant': ['portfolio ai assistant', 'portfolio assistant', 'ai assistant'],
  GateKeeper: ['gatekeeper', 'gate keeper', 'load balancer'],
  'Private Document Q&A': ['private document', 'document q&a', 'document qa', 'ollama', 'chromadb', 'offline rag'],
  'Customer Review Classifier': ['review classifier', 'customer review', 'distilbert', 'sentiment'],
  'Live Sales Pipeline': ['sales pipeline', 'kafka pipeline', 'live sales'],
  'Crypto Market Pipeline': ['crypto', 'airflow pipeline'],
  'Kubernetes with Helm': ['helm', 'kubernetes project', 'kubernetes with helm'],
  'Automated Deployment Pipeline': ['deployment pipeline', 'ansible', 'automated deployment'],
  'GitOps with ArgoCD': ['gitops', 'argocd project'],
};

const SKILL_ALIASES: Record<string, string[]> = {
  LLMs: ['llm', 'llms', 'large language model', 'large language models', 'genai', 'generative ai', 'gen ai'],
  RAG: ['rag', 'retrieval'],
  'AI Agents': ['agent', 'agents', 'agentic'],
  'Node.js': ['node.js', 'nodejs', 'node'],
  'Next.js': ['next.js', 'nextjs'],
  'GitHub Actions': ['github actions'],
  sklearn: ['sklearn', 'scikit', 'scikit learn'],
  Kubernetes: ['kubernetes', 'k8s'],
  PostgreSQL: ['postgresql', 'postgres'],
  Go: ['golang', 'go language', 'go lang'],
  'Hugging Face': ['hugging face', 'huggingface'],
  'Power BI': ['power bi', 'powerbi'],
  JavaScript: ['javascript', 'js'],
  TypeScript: ['typescript', 'ts'],
  Azure: ['azure', 'microsoft cloud'],
  AWS: ['aws', 'amazon web services'],
  GCP: ['gcp', 'google cloud'],
};

const skillTerms = (el: Element) => SKILL_ALIASES[el.name] ?? [el.name.toLowerCase()];
const findSkills = (q: string) => skills.elements.filter((el) => skillTerms(el).some((t) => has(q, t)));
const findJobs = (q: string) =>
  jobs.filter((j) => (COMPANY_ALIASES[j.company] ?? [j.company.toLowerCase()]).some((t) => has(q, t)));
const findProjects = (q: string) =>
  allProjects().filter((p) => [p.title.toLowerCase(), ...(PROJECT_ALIASES[p.title] ?? [])].some((t) => has(q, t)));

/* ---------- Answers ---------- */

const jobReply = (j: Job): BotReply => ({
  text: `${NAME} was ${/^[aeiou]/i.test(j.role) ? 'an' : 'a'} ${j.role} at ${j.company}${j.location ? ` (${j.location})` : ''}, ${dates(j)}.${
    j.summary ? ` ${voice(j.summary)}` : ''
  }`.replace(' was ', j.end === 'Present' ? ' is ' : ' was '),
  bullets: j.highlights.slice(0, 4),
  suggest: ['What did he build on his own?', 'What are his top skills?'],
});

const projectReply = (p: Project): BotReply => ({
  text: `${p.title}: ${p.tagline} ${voice(p.story ?? p.description)}`,
  bullets: p.stack.length ? [`Built with ${p.stack.join(', ')}.`, `Status: ${p.status ?? 'Done'}.`] : undefined,
  links: [
    ...(p.link ? [{ label: p.link.label, href: p.link.href }] : []),
    ...(p.github && p.github !== p.link?.href ? [{ label: 'Source code', href: p.github }] : []),
  ],
  suggest: ['Show me other projects', 'Where has he worked?'],
});

const skillReply = (el: Element): BotReply => {
  const where = usedIn(el);
  return {
    text: `Yes, ${el.name} is in ${NAME}'s toolbox. ${voice(el.note ?? '')}`.trim(),
    bullets: where.length ? [`Where he used it: ${where.join(', ')}.`] : undefined,
    suggest: ['What are his top skills?', 'Tell me about his projects'],
  };
};

const R = {
  hello: (): BotReply => ({
    text: `Hi! I'm a small assistant that knows what's on this page about ${NAME}: his work, projects, skills, education and how to reach him. What would you like to know?`,
    suggest: ['Why hire Likhith?', 'Where does he work now?', 'What are his top skills?', 'Show me his projects'],
  }),
  about: (): BotReply => ({
    text: voice(about.paragraphs.slice(0, 2).join(' ')),
    suggest: ['Where does he work now?', 'What does he do outside work?'],
  }),
  current: (): BotReply => (jobs[0] ? jobReply(jobs[0]) : R.fallback()),
  experience: (): BotReply => ({
    text: `${NAME} has ${config.hero.quickFacts?.[0]?.value ?? 'several years'} of experience across ${jobs.length} teams:`,
    bullets: jobs.map((j) => `${j.role}, ${j.company} (${dates(j)})`),
    suggest: jobs.slice(0, 3).map((j) => `What did he do at ${j.company}?`),
  }),
  years: (): BotReply => ({
    text: `${NAME} has ${config.hero.quickFacts?.[0]?.value ?? 'several years'} of experience ${config.hero.quickFacts?.[0]?.label ?? ''}, starting with an internship in 2020.`.replace('  ', ' '),
    suggest: ['Where has he worked?'],
  }),
  education: (): BotReply => ({
    text: `Here is ${NAME}'s education:`,
    bullets: education.map((e) => `${e.degree}, ${e.school} (${e.years})`),
    suggest: ['Any certifications?', 'Where has he worked?'],
  }),
  certs: (): BotReply => ({
    text: `${NAME} holds these certifications:`,
    bullets: certifications.map((c) => `${c.name} (${c.issuer})`),
    suggest: ['What are his top skills?'],
  }),
  projects: (): BotReply => {
    const projects = allProjects();
    return {
      text: `${NAME} has ${projects.length} projects on this site:`,
      bullets: projects.map((p) => `${p.title}: ${p.tagline}`),
      suggest: projects.slice(0, 3).map((p) => `Tell me about ${p.title}`),
    };
  },
  skills: (): BotReply => ({
    text: `${NAME} works across ${skills.groups.length} areas. The short version:`,
    bullets: skills.groups.map(
      (g) => `${g.label}: ${skills.elements.filter((e) => e.group === g.id).slice(0, 5).map((e) => e.name).join(', ')}`,
    ),
    suggest: ['Does he know Kubernetes?', 'Has he used RAG?', 'Which clouds does he use?'],
  }),
  cloud: (): BotReply => ({
    text: `${NAME} has shipped on all three big clouds:`,
    bullets: skills.elements.filter((e) => e.group === 'cloud').map((e) => `${e.name}: ${e.note ?? ''}`),
    suggest: ['Any certifications?'],
  }),
  ai: (): BotReply => ({
    text: `AI is ${NAME}'s main focus. On this site that includes:`,
    bullets: [
      ...skills.elements.filter((e) => e.group === 'ai').slice(0, 6).map((e) => `${e.name}: ${e.note ?? ''}`),
    ],
    suggest: ['Tell me about AutoLearn', 'Where does he work now?'],
  }),
  location: (): BotReply => ({
    text: `${NAME} is based in ${about.facts.find((f) => /based/i.test(f.label))?.value ?? 'Boston, MA'}. For anything about relocation or remote work, it's best to ask him directly.`,
    links: [mail],
  }),
  lead: (): BotReply => ({
    text: `Plenty. ${NAME} cares as much about lifting people as about shipping code:`,
    bullets: (moments?.items ?? [])
      .filter((m) => m.kind && /leader|teach|mentor|team/i.test(m.kind))
      .map((m) => `${m.title} (${m.value}${m.unit ? ` ${m.unit}` : ''}). ${m.detail}`),
    suggest: ['Why hire Likhith?', 'What does he do outside work?'],
  }),
  hobbies: (): BotReply => ({ text: voice(about.paragraphs[about.paragraphs.length - 1]), suggest: ['What is he proud of?'] }),
  proud: (): BotReply => ({
    text: 'A few moments he is proud of:',
    bullets: (moments?.items ?? []).map((m) => `${m.value}${m.unit ? ` ${m.unit}` : ''}: ${m.title}. ${m.detail}`),
    suggest: ['Tell me about AutoLearn', 'Tell me about GateKeeper'],
  }),
  contact: (): BotReply => ({
    text: `The best way to reach ${NAME} is email at ${contact.email}. LinkedIn works too.`,
    links: contactLinks(),
  }),
  resume: (): BotReply => {
    const r = linkOf('Resume');
    return { text: `Here's ${NAME}'s resume.`, links: r ? [{ label: 'Open resume', href: r.href }] : contactLinks() };
  },
  github: (): BotReply => {
    const g = linkOf('GitHub');
    return { text: `All of ${NAME}'s code projects live on GitHub.`, links: g ? [{ label: 'Open GitHub', href: g.href }] : [] };
  },
  thanks: (): BotReply => ({ text: `Happy to help! If you'd like to talk to ${NAME} himself, he's one email away.`, links: [mail] }),
  why: (): BotReply => ({
    text: `Because he doesn't stop at the demo. ${NAME} takes AI from a notebook all the way to production, and he has done it at real companies, with real numbers to show for it:`,
    bullets: [
      'Proven in production: at Infosys his RAG apps on Azure improved information access for 200+ analysts by 40%, and his fine tuning lifted classification precision from 71% to 89%.',
      'Trusted with high stakes data: at Globus Medical he built clinical AI that surfaced insights for decision makers 65% faster, across 3 sprints with zero production regressions.',
      'Full stack, end to end: data pipelines, models, APIs, Docker, Kubernetes and CI/CD. One person who can own the whole feature, not just one slice of it.',
      'Goes deeper than most: he trained his own 101M parameter language model from scratch and wrote a load balancer in Go that handles 21,900 requests a second with zero errors.',
      'Wins under pressure: 1st place out of 120 at the Boston AI Hackathon.',
      'Easy to work with: he has tutored 25 students and mentored first years, so explaining hard ideas simply comes naturally.',
      `Certified on the clouds teams actually use: ${certifications.map((c) => c.name).join(', ')}.`,
    ],
    links: [mail, ...(linkOf('Resume') ? [{ label: 'Resume', href: linkOf('Resume')!.href }] : [])],
    suggest: ['Where does he work now?', 'Tell me about AutoLearn', 'How can I reach him?'],
  }),
  fallback: (): BotReply => ({
    text: `I can only answer from what's on this site, and I don't have that one. ${NAME} will happily answer it himself, so drop him a line.`,
    links: contactLinks(),
    suggest: ['Where has he worked?', 'Show me his projects', 'What are his top skills?'],
  }),
};

// Things people ask that this site deliberately does not cover
const PRIVATE = [
  'salary', 'pay', 'compensation', 'ctc', 'visa', 'sponsor', 'sponsorship', 'h1b', 'h 1b', 'opt', 'stem opt', 'citizen',
  'green card', 'notice period', 'phone', 'number', 'address', 'age', 'married', 'religion', 'gpa', 'grade', 'grades',
  'availability', 'available', 'start date', 'when can he start', 'relocate', 'relocation', 'remote',
];

export function answer(raw: string): BotReply {
  const q = ` ${words(raw).replace(/\s+/g, ' ').trim()} `;
  if (!q.trim()) return R.hello();

  // Specific things first: a company, a project, a tool
  const js = findJobs(q);
  const ps = findProjects(q);
  if (js.length === 1 && !ps.length) return jobReply(js[0]);
  if (ps.length === 1 && !js.length) return projectReply(ps[0]);

  if (has(q, 'why hire', 'why should', 'hire him', 'hire likhith', 'why him', 'why likhith', 'stand out', 'stands out', 'what makes him', 'unique', 'good fit', 'right fit', 'a fit', 'convince', 'pitch', 'sell me', 'best candidate', 'strengths', 'strength', 'what sets him', 'value', 'bring to'))
    return R.why();
  if (has(q, 'thanks', 'thank you', 'thx', 'cool', 'great', 'awesome', 'nice')) return R.thanks();
  if (has(q, 'resume', 'cv')) return R.resume();
  if (has(q, 'email', 'mail', 'contact', 'reach', 'hire', 'hiring', 'call', 'meet', 'talk', 'linkedin', 'connect', 'message', 'interview'))
    return R.contact();
  if (has(q, 'github', 'code samples', 'repos', 'repositories')) return R.github();
  if (PRIVATE.some((t) => has(q, t))) return has(q, 'where') && has(q, 'based', 'live', 'located') ? R.location() : R.fallback();

  if (js.length > 1) return { text: 'Here are those roles:', bullets: js.map((j) => `${j.role}, ${j.company} (${dates(j)}). ${j.summary ?? ''}`) };
  if (ps.length > 1) return { text: 'Here are those projects:', bullets: ps.map((p) => `${p.title}: ${p.tagline}`) };

  const ss = findSkills(q);
  if (ss.length === 1) return skillReply(ss[0]);
  if (ss.length > 1)
    return {
      text: `Yes to ${ss.map((s) => s.name).join(' and ')}.`,
      bullets: ss.map((s) => `${s.name}: ${s.note ?? ''} ${usedIn(s).length ? `Used at ${usedIn(s).slice(0, 4).join(', ')}.` : ''}`.trim()),
    };

  // Asking about a tool that is not on the site
  if (has(q, 'know', 'knows', 'use', 'used', 'uses', 'familiar', 'worked with', 'experience with', 'experience in', 'proficient'))
    return { ...R.fallback(), text: `I don't see that on this site, so I can't say for sure. ${NAME} can tell you himself.` };
  if (has(q, 'hi', 'hello', 'hey', 'yo', 'hola', 'help', 'what can you do', 'what can i ask')) return R.hello();
  if (has(q, 'how many years', 'years of experience', 'how long', 'years', 'experienced', 'senior', 'junior')) return R.years();
  if (has(q, 'now', 'current', 'currently', 'today', 'present', 'latest', 'recent')) return R.current();
  if (has(q, 'education', 'degree', 'study', 'studied', 'university', 'college', 'school', 'masters', 'master', 'ms', 'bachelor', 'graduate', 'graduated', 'northeastern', 'nmam'))
    return R.education();
  if (has(q, 'cert', 'certs', 'certified', 'certificate', 'certificates', 'certification', 'certifications')) return R.certs();
  if (has(q, 'project', 'projects', 'built', 'build', 'portfolio', 'side projects', 'made', 'demo', 'demos')) return R.projects();
  if (has(q, 'cloud', 'clouds')) return R.cloud();
  if (has(q, 'skill', 'skills', 'stack', 'tech', 'tools', 'toolbox', 'technologies', 'languages', 'language', 'know', 'good at', 'expertise'))
    return R.skills();
  if (has(q, 'leadership', 'leader', 'lead', 'led', 'leading', 'mentor', 'mentored', 'mentoring', 'volunteer', 'volunteering', 'teach', 'teaching', 'taught', 'tutor', 'tutored', 'council', 'society', 'vp', 'vice president', 'community', 'teamwork', 'team player'))
    return R.lead();
  if (has(q, 'hobby', 'hobbies', 'free time', 'outside', 'fun', 'football', 'soccer', 'anime', 'weekend', 'weekends'))
    return R.hobbies();
  if (has(q, 'experience', 'work', 'worked', 'job', 'jobs', 'career', 'companies', 'company', 'role', 'roles', 'background', 'employer', 'employers', 'internship', 'internships', 'intern'))
    return R.experience();
  if (has(q, 'where', 'based', 'location', 'live', 'lives', 'city', 'boston')) return R.location();
  if (has(q, 'proud', 'achievement', 'achievements', 'award', 'awards', 'hackathon', 'win', 'won', 'numbers', 'highlights')) return R.proud();
  if (has(q, 'ai', 'ml', 'machine learning', 'artificial intelligence')) return R.ai();
  if (has(q, 'who', 'about', 'yourself', 'himself', 'introduce', 'summary', 'tell me about likhith', 'likhith', 'him')) return R.about();

  return R.fallback();
}

export const firstMessage = R.hello;
