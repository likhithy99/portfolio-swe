# Likhith Yogesh · Portfolio

My personal portfolio, built with Next.js, React, TypeScript and Tailwind CSS.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

## Editing content

Every piece of text on the site lives in one file: `app/data/portfolio.json`.
Components read it through `getPortfolio()` in `app/data/portfolio.ts`, so you
never need to touch a component to change what the site says.

| To change | Edit in `portfolio.json` |
|---|---|
| Name, role, tagline, bio, links | `profile` |
| A job | `experience` (first three highlights show, the rest sit behind "Show all") |
| The "What I can build for you" rows | `services` |
| A project | `projects` (set `"highlight": true` to pin it to the top) |
| Skills and certifications | `skills.categories`, `certifications` |
| Testimonials | `testimonials` (the section stays hidden while this is empty) |

Any social link left as `""` is hidden automatically, and so is a project's
Live project button when `liveUrl` is empty.

### Project images

Images live in `public/projects/`. Each project lists them under `images`,
with a caption and a `fit`:

* `"cover"` for screenshots, which fill the frame
* `"contain"` for charts and diagrams, which are shown whole

The first image is the one on the project card; the story panel shows them all.

## Structure

```
app/
  data/portfolio.json     all site content
  data/portfolio.ts       types and getPortfolio()
  components/             one file per section
  globals.css             colours, type and shared styles
public/
  avatar.webp             hero portrait
  projects/               project screenshots, charts and diagrams
```
