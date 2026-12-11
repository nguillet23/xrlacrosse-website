# Architecture: LacrosseWebsite_React

## Stack

- **Vite + React + TypeScript (strict):** a plain single-page app with no framework layer on top, so there's less to learn than a full framework like Next.js.
- **Styling:** plain CSS with design tokens (CSS variables) in one global file, plus CSS Modules per component.
- **Package manager:** pnpm, Node 22 LTS.
- **Quality:** oxlint, Prettier, `tsc` type check, Lighthouse CI, link check.
- **Hosting:** GitHub Pages through a GitHub Actions workflow. The repo is `xrlacrosse-nova/xrlacrosse-nova.github.io`, so the site is served at the root (https://xrlacrosse-nova.github.io/) and Vite `base` stays at its default, `/`.

## Visual design

Villanova colors, based on the Villanova Athletics site (https://villanova.com/index.aspx). Values come from its stylesheet:

| Token               | Hex       | Use                                                                   |
| ------------------- | --------- | --------------------------------------------------------------------- |
| `--nova-navy`       | `#00205B` | Primary brand color: nav, headings, buttons                           |
| `--nova-navy-deep`  | `#020930` | Dark section backgrounds, footer                                      |
| `--nova-blue`       | `#3DB7E4` | Accent: links, highlights, active nav, the ball in the hero animation |
| `--nova-gray-light` | `#F0F0F0` | Light section backgrounds, cards                                      |
| `--nova-gray`       | `#636363` | Secondary text                                                        |
| white               | `#FFFFFF` | Main background, text on navy                                         |

Fonts: villanova.com uses DIN OT, Gotham, and Klinic Slab, which are paid fonts. We use free look-alikes, self-hosted through Fontsource (no Google Fonts requests): **Barlow Condensed** 600/700 (like DIN) for uppercase headings and **Montserrat** (variable, like Gotham) for body text.

Tokens live in `src/styles/tokens.css`. Components use the role tokens (`--bg`, `--text`, `--accent`, `--link`, ...) rather than the raw palette.

**Contrast rule:** light blue `#3DB7E4` is only 2.3:1 on white, so it is never used for text on light backgrounds. Use it for lines, borders, and the ball, or for text on navy (6.7:1 or better). Links on light backgrounds are navy with an underline. Every text pairing in the tokens meets WCAG AA (4.5:1).

## Folder layout

```
src/
  main.tsx            # entry point
  App.tsx             # page: renders sections in order
  styles/             # tokens.css, global.css
  components/         # Navbar, Hero, Trajectory (hero animation), Section, Footer, MediaBlock
    blocks/           # SectionBlocks (renders each section's body), Timeline, Learnings
  hooks/              # useActiveSection (which section is on screen, for the nav)
  content/            # all site text and data (see below)
  lib/                # small helpers (asset URLs)
public/
  videos/             # self-hosted .mp4 files
  images/
```

## Data model

All content lives in typed TS files under `src/content/`; the types are in `src/content/types.ts`, so a missing field fails `pnpm typecheck`. Arrays are shown in the order they're written (no `order` fields).

| File                            | Holds                                                                       |
| ------------------------------- | --------------------------------------------------------------------------- |
| `site.ts`                       | Site title, tagline, hero text, project repo link                           |
| `sections.ts`                   | The page's sections in order. The nav is built from this list.              |
| `metrics.ts`, `testimonials.ts` | Shown in the Testing section                                                |
| `timeline.ts`                   | Major milestones, oldest first                                              |
| `learnings.ts`                  | Team-written lessons, grouped by category (technical, teamwork, process)    |
| `team.ts`                       | Team members, optional photo                                                |
| `drafts.ts`                     | Lists everything still marked `draft`; printed to the console in `pnpm dev` |

- **SectionContent:** `id`, `navLabel`, `title`, `lead?`, `variant` (`light` / `alt` / `dark`), `status`, `blocks`
- **Block** (union on `type`), rendered in order:
  - `text`: heading, paragraphs, optional `media` beside them
  - `cards`, `specs`, `media`, `links`
  - `metrics`, `testimonials`, `timeline`, `learnings`, `team`: pull from their own data files
- **Media** (union on `kind`): `image` needs `src` and `alt`; `video` needs `src` and `label`; `placeholder` needs `label`. `src` is a path inside `public/` with no leading slash; components turn it into a URL with `asset()` from `src/lib/asset.ts`.
- **Metric:** `value`, `label`, `note` · **Testimonial:** `author`, `position?`, `quote` · **TeamMember:** `name`, `position`, `photo?` · **TimelineEntry:** `date` (display text), `title`, `summary`, `media?` · **Learning:** `title`, `body`, `category`

Every item has `status: 'draft' | 'final'`. Text in `[square brackets]` is placeholder copy.

**Section colors:** each section background (`light`, `alt`, `dark`) sets local variables (`--surface`, `--surface-border`, `--heading`, `--muted`) that blocks use, so cards, stats, and quotes look right on any background without their own variants.

## Key boundaries

- **Content (`src/content/`)** owns all words, numbers, and media references. Components never hardcode copy.
- **Components (`src/components/`)** own layout and behavior only. They take typed props.
- **Static assets (`public/`)** are served as-is. URLs are still built from `import.meta.env.BASE_URL`, so the site keeps working if it ever moves under a sub-path.
- **CI/CD (`.github/workflows/`)** runs lint, type check, and build on PRs. It deploys to Pages on merge to `main`.
