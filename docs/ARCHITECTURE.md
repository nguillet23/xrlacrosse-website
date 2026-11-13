# Architecture: LacrosseWebsite_React

## Stack

- **Vite + React + TypeScript (strict):** a plain single-page app with no framework layer on top, so there's less to learn than Astro or Next.js.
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
  components/         # Navbar, Hero, Section, Footer, MediaBlock, MetricCard, Timeline, ...
  hooks/              # useActiveSection (which section is on screen, for the nav)
  content/            # all site text and data (see below)
public/
  videos/             # self-hosted .mp4 files
  images/
```

## Data model (sketch)

All content lives in typed TS files under `src/content/`, so a missing field fails the type check.

- **Section:** `id`, `navLabel`, `title`, `lead?`, `body` (paragraphs or blocks), `media?: MediaBlock[]`, `order`, `status: 'draft' | 'final'`
- **MediaBlock** (union on `kind`):
  - `image`: needs `src` and `alt`
  - `video`: needs `src` and `label`
  - `placeholder`: needs `label`
- **Metric:** `value`, `label`, `note`, `order`, `status`
- **Testimonial:** `author`, `position?`, `quote`, `order`, `status`
- **TeamMember:** `name`, `position`, `photo?`, `order`
- **TimelineEntry:** `date`, `title`, `summary`, `media?`, `order`
- **Learning:** `title`, `body`, `category?` (for example technical, teamwork, process)

`status: 'draft'` marks content that still holds placeholders, so we can list what's left before launch.

## Key boundaries

- **Content (`src/content/`)** owns all words, numbers, and media references. Components never hardcode copy.
- **Components (`src/components/`)** own layout and behavior only. They take typed props.
- **Static assets (`public/`)** are served as-is. URLs are still built from `import.meta.env.BASE_URL`, so the site keeps working if it ever moves under a sub-path.
- **CI/CD (`.github/workflows/`)** runs lint, type check, and build on PRs. It deploys to Pages on merge to `main`.
