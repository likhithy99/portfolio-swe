import SectionHead from "./SectionHead";

type Role = {
  company: string;
  logo: string;
  role: string;
  period: string;
  start: [number, number]; // [year, month 1-12]
  end: [number, number];
  location: string;
  tags: string[];
  bullets: string[];
  summary?: string;
  focus?: string[];
};

const roles: Role[] = [
  {
    company: "Ipser Labs",
    logo: "",
    role: "AI Software Engineer",
    period: "Jun 2026 to Present",
    start: [2026, 6],
    end: [2026, 12],
    location: "",
    summary:
      "I build AI products from start to finish: the data they learn from, the models and agents themselves, the checks that keep them honest, and the cloud systems that run them for real users.",
    focus: ["RAG and search", "AI agents", "Fine tuning", "Evals and guardrails", "Production AI"],
    tags: ["LLMs", "RAG", "AI Agents", "Vector Search", "Fine Tuning", "Evals", "Guardrails", "Python", "Docker", "Kubernetes", "CI/CD"],
    bullets: [
      "Build AI features that answer questions from company data, covering every step from cleaning and splitting documents to embeddings, vector search and ranking the best results.",
      "Build AI agents that work through tasks step by step, calling tools and APIs to get real work done instead of just chatting.",
      "Fine tune models on our own data, and build the datasets we use to train and test them.",
      "Make AI answers trustworthy with automated quality tests, guardrails against prompt injection and unsafe output, and monitoring once features are live.",
      "Ship it all to production, deploying and scaling the AI services in the cloud with Docker, Kubernetes and CI/CD while keeping them fast and affordable.",
      "Build the data pipelines that feed the AI, plus the product features and APIs people actually use.",
    ],
  },
  {
    company: "Globus Medical",
    logo: "/globus_logo.png",
    role: "Software Engineer Intern",
    period: "Sep 2025 to Dec 2025",
    start: [2025, 9],
    end: [2025, 12],
    location: "",
    tags: ["Docker", "AWS", "GitHub Actions", "Terraform", "Prometheus", "Grafana"],
    bullets: [
      "Packaged our backend services with Docker and moved them to AWS, so they ran the same way on every laptop and in the cloud.",
      "Built GitHub Actions pipelines that build, test and deploy every change, so releases no longer depended on manual steps.",
      "Set up our cloud infrastructure with Terraform, so any environment could be rebuilt exactly and every change was tracked.",
      "Added monitoring and alerts with Prometheus and Grafana, so we found out about problems sooner.",
      "Worked in an Agile team on code reviews and reliability fixes.",
    ],
  },
  {
    company: "Infosys",
    logo: "/infosys_logo.png",
    role: "Senior Systems Engineer",
    period: "Aug 2021 to Dec 2023",
    start: [2021, 8],
    end: [2023, 12],
    location: "Bangalore, India",
    tags: ["Java", "Python", "SQL", "Microservices", "CI/CD", "Shell"],
    bullets: [
      "Built and looked after backend services in Java and Python for large enterprise clients.",
      "Automated deployments and routine operations work with shell scripts and CI/CD, cutting down on manual release work.",
      "Rewrote slow SQL queries and improved database designs to make applications faster.",
      "Split parts of client applications into microservices, so they were easier to change and scale.",
      "Worked with other teams to fix production issues and make systems more stable.",
    ],
  },
  {
    company: "Larsen & Toubro",
    logo: "/lt_logo.png",
    role: "Software Engineer Intern",
    period: "May 2020 to Aug 2020",
    start: [2020, 5],
    end: [2020, 8],
    location: "Mumbai, India",
    tags: ["Python", "Automation", "Backend"],
    bullets: [
      "Wrote Python scripts that took care of repetitive engineering tasks automatically.",
      "Helped build application features, following the team's coding and version control practices.",
      "Helped test and debug the software to make it more reliable.",
    ],
  },
];

const study = [
  { label: "MS Information Systems", org: "Northeastern University", start: [2024, 1] as [number, number], end: [2026, 4] as [number, number] },
  { label: "BE Computer Science", org: "NMAM University", start: [2017, 8] as [number, number], end: [2021, 6] as [number, number] },
];

const FIRST = 2017;
const LAST = 2026;
const years = Array.from({ length: LAST - FIRST + 1 }, (_, i) => FIRST + i);
const pos = ([y, m]: [number, number]) => ((y - FIRST + (m - 1) / 12) / (LAST - FIRST + 1)) * 100;

function Timeline() {
  const rows = [
    ...roles.map((r) => ({ title: r.role, org: r.company, start: r.start, end: r.end, period: r.period, kind: "work" as const })),
    ...study.map((s) => ({ title: s.label, org: s.org, start: s.start, end: s.end, period: "", kind: "study" as const })),
  ];
  return (
    <div className="glass rounded-[26px] p-6 sm:p-8 overflow-x-auto" data-reveal>
      <div className="min-w-[760px]">
        <div className="grid grid-cols-[220px_1fr] gap-6 mb-3">
          <span />
          <div className="relative h-5">
            {years.map((y) => (
              <span key={y} className="absolute mono text-[11px] -translate-x-1/2" style={{ left: `${pos([y, 1])}%`, color: "var(--muted)" }}>
                {y}
              </span>
            ))}
          </div>
        </div>
        {rows.map((r) => {
          const left = pos(r.start);
          const width = Math.max(pos([r.end[0], r.end[1] + 1]) - left, 2.2);
          return (
            <div key={r.title + r.org} className="grid grid-cols-[220px_1fr] gap-6 items-center py-3" style={{ borderTop: "1px solid var(--line)" }}>
              <div>
                <div className="font-semibold text-sm leading-tight">{r.title}</div>
                <div className="text-xs" style={{ color: "var(--muted)" }}>{r.org}</div>
              </div>
              <div className="relative h-8">
                {years.map((y) => (
                  <span key={y} className="absolute top-0 bottom-0 w-px" style={{ left: `${pos([y, 1])}%`, background: "var(--line)" }} />
                ))}
                <div
                  className="absolute top-1 bottom-1 rounded-full flex items-center px-3"
                  style={{
                    left: `${left}%`,
                    width: `${width}%`,
                    background: r.kind === "work" ? "var(--green)" : "rgba(var(--green-rgb), 0.12)",
                    border: r.kind === "work" ? "none" : "1.5px dashed rgba(var(--green-rgb), 0.5)",
                  }}
                  title={`${r.org}${r.period ? " · " + r.period : ""}`}
                >
                  {width > 14 && r.period && (
                    <span className="mono text-[10.5px] text-white whitespace-nowrap">{r.period}</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        <div className="flex gap-6 mt-4 text-xs" style={{ color: "var(--muted)" }}>
          <span className="flex items-center gap-2"><span className="w-5 h-2.5 rounded-full" style={{ background: "var(--green)" }} /> Work</span>
          <span className="flex items-center gap-2"><span className="w-5 h-2.5 rounded-full" style={{ border: "1.5px dashed rgba(var(--green-rgb),0.5)" }} /> Study</span>
        </div>
      </div>
    </div>
  );
}

function RoleCard({ r, wide }: { r: Role; wide?: boolean }) {
  return (
    <article className={`glass rounded-[26px] p-7 card-lift ${wide ? "lg:col-span-2" : ""}`} data-reveal>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          {r.logo ? (
            <div className="rounded-xl bg-white p-2 shrink-0" style={{ border: "1px solid var(--line)", lineHeight: 0 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={r.logo} alt="" style={{ height: 30, width: "auto" }} />
            </div>
          ) : (
            <div className="display rounded-xl shrink-0 flex items-center justify-center" style={{ width: 48, height: 48, background: "var(--green-soft)", color: "var(--green)", fontSize: "1.4rem" }} aria-hidden>
              {r.company.split(" ").map((w) => w[0]).join("").slice(0, 2)}
            </div>
          )}
          <div>
            <h3 className="font-semibold text-xl leading-tight">{r.role}</h3>
            <div className="font-semibold" style={{ color: "var(--green)" }}>{r.company}</div>
          </div>
        </div>
        <div className="text-right">
          {r.period.includes("Present") && (
            <span className="inline-flex items-center gap-2 mono text-[11px] mb-1" style={{ color: "var(--green)" }}>
              <span className="live-dot" /> Current
            </span>
          )}
          <div className="mono text-xs">{r.period}</div>
          {r.location && <div className="text-xs mt-1" style={{ color: "var(--muted)" }}>{r.location}</div>}
        </div>
      </div>
      {r.summary && (
        <p className="mt-6 text-lg leading-relaxed max-w-3xl" style={{ color: "var(--ink)" }}>
          {r.summary}
        </p>
      )}
      {r.focus && (
        <div className="flex flex-wrap gap-2 mt-5">
          {r.focus.map((f) => (
            <span key={f} className="chip" style={{ background: "var(--green-soft)", borderColor: "transparent", color: "var(--green-deep)", fontWeight: 600 }}>{f}</span>
          ))}
        </div>
      )}
      {r.bullets.length > 0 && <ul className={`mt-6 grid gap-x-10 gap-y-3 ${wide ? "md:grid-cols-2" : ""}`}>
        {r.bullets.map((b) => (
          <li key={b} className="flex gap-3 text-[0.95rem] leading-relaxed" style={{ color: "var(--ink-2)" }}>
            <span className="mt-[0.55rem] w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "var(--green)" }} />
            {b}
          </li>
        ))}
      </ul>}
      {r.tags.length > 0 && <div className="flex flex-wrap gap-1.5 mt-6">
        {r.tags.map((t) => (
          <span key={t} className="chip chip--mono">{t}</span>
        ))}
      </div>}
    </article>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-28 px-6">
      <div className="max-w-[1280px] mx-auto">
        <SectionHead
          num="03"
          label="Experience"
          intro="It started with a computer science degree and an internship at L&T. Then over two years at Infosys, a master's at Northeastern, cloud and DevOps work at Globus Medical, and now AI engineering at Ipser Labs."
        >
          From backend
          <br />
          services to <em>AI</em>
          <br />
          <em>engineering</em>
        </SectionHead>

        <div className="mt-14">
          <Timeline />
        </div>

        <div className="mt-5 grid lg:grid-cols-2 gap-5">
          {roles.map((r, i) => (
            <RoleCard key={r.company} r={r} wide={i === 0 || i === roles.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
