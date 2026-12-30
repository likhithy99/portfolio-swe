import { getPortfolio } from "../data/portfolio";
import { FileIcon, GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon } from "./Icons";

/** Pill row of social links. Any link left empty in portfolio.json is hidden. */
export default function SocialLinks({ className = "" }: { className?: string }) {
  const { social } = getPortfolio().profile;
  const links = [
    { label: "GitHub", href: social.github, icon: <GitHubIcon /> },
    { label: "LinkedIn", href: social.linkedin, icon: <LinkedInIcon /> },
    { label: "Email", href: social.email && `mailto:${social.email}`, icon: <MailIcon /> },
    { label: "Phone", href: social.phone && `tel:${social.phone.replace(/\s/g, "")}`, icon: <PhoneIcon /> },
    { label: "Résumé", href: social.resume, icon: <FileIcon /> },
  ].filter((l) => l.href);

  return (
    <ul className={`flex flex-wrap gap-2 list-none m-0 p-0 ${className}`}>
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href}
            className="pill"
            {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {l.icon}
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
