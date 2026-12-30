import SectionHead from "./SectionHead";

const principles = [
  {
    k: "Automate",
    title: "Automate the path to production",
    body: "If shipping something needs a checklist, it needs a pipeline instead. I automate the boring steps so nobody has to remember them.",
  },
  {
    k: "Observe",
    title: "Watch it once it ships",
    body: "Dashboards and alerts are part of the job, not an extra. I want to know something is broken before the people using it do.",
  },
  {
    k: "Own",
    title: "Own the whole thing",
    body: "I like following a project through every layer: the data, the model, the API, the servers it runs on, and the monitoring that keeps it healthy.",
  },
];

const interests = [
  "Cloud infrastructure",
  "Automated deployments",
  "Kubernetes & GitOps",
  "Infrastructure as code",
  "Observability & SRE",
  "Platform engineering",
  "LLM systems & RAG",
  "Data pipelines",
];

const education = [
  {
    school: "Northeastern University",
    degree: "MS, Information Systems",
    meta: "Boston, MA · Jan 2024 to Apr 2026",
  },
  {
    school: "NMAM University",
    degree: "BE, Computer Science",
    meta: "Aug 2017 to Jun 2021",
  },
];

export default function About() {
  return (
    <section id="about" className="py-28 px-6">
      <div className="max-w-[1280px] mx-auto">
        <SectionHead
          num="02"
          label="About"
          intro={
            <>
              I&apos;m an AI Software Engineer at <strong>Ipser Labs</strong>. I started
              out writing backend code at <strong>Infosys</strong> and{" "}
              <strong>Larsen &amp; Toubro</strong>, then moved into cloud and DevOps at{" "}
              <strong>Globus Medical</strong>. Along the way I got hooked on the
              question of how software gets from a laptop to the real world and stays
              running there. Now I bring that same habit to AI: I don&apos;t just want a
              model that works in a notebook, I want a product people can rely on.
            </>
          }
        >
          From backend
          <br />
          code to <em>AI</em>
          <br />
          products
        </SectionHead>

        <div className="mt-16 grid lg:grid-cols-3 gap-5">
          {principles.map((p, i) => (
            <div key={p.k} className="glass rounded-[26px] p-7 card-lift" data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
              <div className="flex items-center justify-between">
                <span className="chip chip--mono" style={{ color: "var(--green)", background: "var(--green-soft)", borderColor: "transparent" }}>
                  {p.k}
                </span>
                <span className="mono text-xs" style={{ color: "var(--muted)" }}>0{i + 1}</span>
              </div>
              <h3 className="display mt-8" style={{ fontSize: "2rem", lineHeight: 0.95 }}>
                {p.title}
              </h3>
              <p className="mt-4 leading-relaxed" style={{ color: "var(--ink-2)" }}>
                {p.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 grid lg:grid-cols-[1.4fr_1fr] gap-5">
          <div className="glass rounded-[26px] p-7" data-reveal>
            <div className="eyebrow mb-5">Focus areas</div>
            <div className="flex flex-wrap gap-2">
              {interests.map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>
          </div>
          <div className="glass rounded-[26px] p-7" data-reveal>
            <div className="eyebrow mb-5">Education</div>
            <div className="space-y-5">
              {education.map((e, i) => (
                <div key={e.school} style={i ? { borderTop: "1px solid var(--line)", paddingTop: "1.25rem" } : undefined}>
                  <div className="font-semibold text-lg">{e.school}</div>
                  <div style={{ color: "var(--ink-2)" }}>{e.degree}</div>
                  <div className="mono text-xs mt-1" style={{ color: "var(--muted)" }}>{e.meta}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
