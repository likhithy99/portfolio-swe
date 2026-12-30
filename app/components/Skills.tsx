import SectionHead from "./SectionHead";

const skillGroups = [
  {
    label: "Cloud Platforms",
    prefix: "cloud",
    skills: ["AWS", "GCP"],
  },
  {
    label: "DevOps & CI/CD",
    prefix: "cicd",
    skills: [
      "GitHub Actions",
      "CI/CD Pipelines",
      "Docker",
      "Kubernetes",
      "Terraform",
      "Linux",
    ],
  },
  {
    label: "Observability",
    prefix: "obs",
    skills: [
      "Prometheus",
      "Grafana",
      "Monitoring & Alerting",
      "On-call / Incident Response",
    ],
  },
  {
    label: "Languages",
    prefix: "lang",
    skills: ["Python", "Java", "Go", "TypeScript", "SQL"],
  },
  {
    label: "Backend & Data",
    prefix: "backend",
    skills: ["REST APIs", "PostgreSQL", "DynamoDB", "Microservices"],
  },
  {
    label: "Machine Learning & Data Science",
    prefix: "ml",
    skills: [
      "Machine Learning",
      "scikit-learn",
      "XGBoost / LightGBM",
      "Model Evaluation & Calibration",
      "SHAP / Explainable AI",
      "Feature Engineering",
      "pandas / NumPy",
    ],
  },
  {
    label: "NLP, LLMs & Deep Learning",
    prefix: "nlp",
    skills: [
      "NLP",
      "Deep Learning",
      "Transformers (DistilBERT)",
      "LLM Pretraining (from scratch)",
      "Fine-tuning (LoRA, DPO)",
      "RAG & Hybrid Retrieval",
      "LLM Inference & Serving",
      "PyTorch",
      "Hugging Face",
      "Model Serving (FastAPI)",
      "Streamlit",
    ],
  },
];

export const certifications = [
  "AWS Certified Cloud Practitioner",
  "Google Cloud Professional Cloud Architect",
  "Microsoft Technical Associate",
];

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-6">
      <div className="max-w-[1280px] mx-auto">
        <SectionHead
          num="04"
          label="Skills"
          intro="The tools I reach for, grouped by the layer of the stack they live in."
        >
          The <em>toolkit</em>
        </SectionHead>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((g, i) => (
            <div key={g.prefix} className="glass rounded-[26px] p-7" data-reveal style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
              <div className="flex items-center justify-between mb-5">
                <h3 className="display" style={{ fontSize: "1.7rem" }}>{g.label}</h3>
                <span className="mono text-xs" style={{ color: "var(--muted)" }}>{String(g.skills.length).padStart(2, "0")}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {g.skills.map((s) => (
                  <span key={s} className="chip">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 glass rounded-[26px] p-7 grid md:grid-cols-[200px_1fr] gap-6 items-center" data-reveal>
          <div className="eyebrow">Certified in</div>
          <div className="grid sm:grid-cols-3 gap-3">
            {certifications.map((c) => (
              <div key={c} className="flex items-center gap-3 rounded-2xl p-4" style={{ background: "rgba(255,255,255,0.7)", border: "1px solid var(--line)" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <circle cx="12" cy="9" r="6" /><path d="M8.5 13.5L7 22l5-3 5 3-1.5-8.5" />
                </svg>
                <span className="text-sm font-semibold leading-snug">{c}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
