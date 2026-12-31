import { getPortfolio } from "../data/portfolio";
import TypedRoles from "./TypedRoles";

export default function HeroSection() {
  const { profile } = getPortfolio();
  const { social } = profile;
  const links = [
    { label: "GitHub", href: social.github },
    { label: "LinkedIn", href: social.linkedin },
    { label: "Email", href: social.email && `mailto:${social.email}` },
  ].filter((l) => l.href);

  return (
    <section id="top" className="px-6 pt-32 pb-24 sm:pt-40">
      <div className="max-w-[1180px] mx-auto grid lg:grid-cols-[1.35fr_1fr] gap-14 lg:gap-20 items-center">
        <div>
          <h1 className="heading" style={{ fontSize: "clamp(3rem, 7vw, 5.75rem)", letterSpacing: "-0.04em", lineHeight: 1 }}>
            {profile.name}
          </h1>
          <TypedRoles roles={profile.roles} />
          <p className="mt-8 max-w-xl text-xl leading-relaxed" style={{ color: "var(--text-2)" }}>
            {profile.tagline} Based in {profile.location}.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn btn--primary">See my projects</a>
            {social.resume && (
              <a href={social.resume} target="_blank" rel="noopener noreferrer" className="btn btn--secondary">
                Resume ↗
              </a>
            )}
          </div>
          <ul className="mt-8 list-none m-0 p-0 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem]">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="quiet-link" {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mx-auto w-full max-w-[420px] lg:max-w-none">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/me.webp"
            alt={`Portrait of ${profile.name}`}
            width={800}
            height={800}
            className="w-full h-auto block rounded-[28px]"
            style={{ aspectRatio: "4 / 5", objectFit: "cover", objectPosition: "center 30%", border: "1px solid var(--line)" }}
          />
        </div>
      </div>
    </section>
  );
}
