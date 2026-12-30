import { Monogram } from "./Nav";
import { certifications } from "./Skills";
import { EMAIL, GITHUB, LINKEDIN, RESUME_URL } from "../data/site";

const explore = [
  { label: "Selected work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const col = "mono text-[11px] tracking-widest uppercase mb-4";
  return (
    <footer className="px-6 pt-10 pb-12">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr] gap-10 py-10" style={{ borderTop: "1px solid var(--line)" }}>
          <div>
            <div className="flex items-center gap-3">
              <Monogram size={40} />
              <span className="display" style={{ fontSize: "1.8rem" }}>Likhith Yogesh</span>
            </div>
            <p className="mt-4 max-w-xs" style={{ color: "var(--ink-2)" }}>
              AI Software Engineer at Ipser Labs. I build AI products, cloud setups and data pipelines.
            </p>
          </div>
          <div>
            <div className={col} style={{ color: "var(--muted)" }}>Explore</div>
            <ul className="space-y-2 list-none p-0 m-0">
              {explore.map((e) => (
                <li key={e.href}><a href={e.href} className="nav-link">{e.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className={col} style={{ color: "var(--muted)" }}>Contact</div>
            <ul className="space-y-2 list-none p-0 m-0">
              <li><a className="nav-link" href={`mailto:${EMAIL}`}>Email</a></li>
              <li><a className="nav-link" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a className="nav-link" href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a></li>
              <li><a className="nav-link" href={RESUME_URL} target="_blank" rel="noopener noreferrer">Résumé</a></li>
            </ul>
          </div>
          <div>
            <div className={col} style={{ color: "var(--muted)" }}>Certifications</div>
            <ul className="space-y-2 list-none p-0 m-0 text-[0.92rem]" style={{ color: "var(--ink-2)" }}>
              {certifications.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 text-sm" style={{ borderTop: "1px solid var(--line)", color: "var(--muted)" }}>
          <span>© {year} Likhith Yogesh · Built with Next.js</span>
          <a href="#top" className="link-arrow">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
