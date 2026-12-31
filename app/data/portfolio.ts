// Every piece of site content lives in portfolio.json.
// Components read it through getPortfolio(), never hardcoded strings.
import data from "./portfolio.json";

export type Social = {
  github: string;
  linkedin: string;
  email: string;
  phone: string;
  resume: string;
  instagram: string;
  website: string;
};

export type Profile = {
  name: string;
  shortName: string;
  role: string;
  roles: string[]; // typed one after another in the hero
  company: string;
  tagline: string;
  specialization: string;
  location: string;
  yearsOfExperience: string;
  avatar: string;
  bio: string;
  social: Social;
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  logo: string;
  summary: string;
  highlights: string[];
  tags: string[];
};

export type Service = { title: string; description: string; items: string[] };

export type ProjectImage = { src: string; caption: string; fit: "cover" | "contain" };

export type Project = {
  id: string;
  title: string;
  kicker: string;
  layer: string;
  hook: string;
  highlights: string[];
  story: string;
  built: string[];
  tags: string[];
  github: string;
  liveUrl: string;
  status: "completed" | "in-progress";
  role: string;
  highlight: boolean;
  group: string;
  images: ProjectImage[];
  chart?: { caption: string; unit: string; bars: { label: string; value: number }[] };
};

export type ProjectGroup = { id: string; title: string; short: string; mobile: string; blurb: string };

export type Testimonial = { id: string; quote: string; name: string; role: string; avatarColor: string };

export type Portfolio = {
  profile: Profile;
  experience: Experience[];
  services: Service[];
  skills: { categories: { name: string; items: string[] }[] };
  education: { school: string; degree: string; period: string; location: string }[];
  certifications: string[];
  projectGroups: ProjectGroup[];
  projects: Project[];
  testimonials: Testimonial[];
};

const portfolio = data as Portfolio;

export function getPortfolio(): Portfolio {
  return portfolio;
}

/** Projects in each group, in the order they appear in portfolio.json. */
export function projectsInGroup(groupId: string): Project[] {
  return portfolio.projects.filter((p) => p.group === groupId);
}
