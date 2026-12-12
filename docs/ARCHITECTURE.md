# Architecture: LacrosseWebsite_React

## Stack

- **Vite + React + TypeScript (strict):** a plain single-page app with no framework layer on top, so there's less to learn than a full framework like Next.js.
- **Styling:** plain CSS with design tokens (CSS variables) in one global file, plus CSS Modules per component.
- **Package manager:** pnpm, Node 22 LTS.
- **Quality:** oxlint, Prettier, `tsc` type check, Lighthouse CI, link check.
- **Hosting:** GitHub Pages through a GitHub Actions workflow. The repo is `xrlacrosse-nova/xrlacrosse-nova.github.io`, so the site is served at the root (https://xrlacrosse-nova.github.io/) and Vite `base` stays at its default, `/`.

## Visual design

Villanova colors, based on the Villanova Athletics site (https://villanova.com/index.aspx). Values come from its stylesheet:

| Token               | Hex       | Use                                                                       |
| ------------------- | --------- | ------------------------------------------------------------------------- |
| `--nova-navy`       | `#00205B` | Nav, the dark Software section, headings on white                         |
| `--nova-navy-deep`  | `#020930` | Hero and footer                                                           |
| `--nova-blue`       | `#3DB7E4` | The ball: the hero shot path, the nav dot; also focus ring, links on navy |
| `--nova-gray-light` | `#F0F0F0` | Quiet surfaces: the light mat behind the overview slide on navy           |
| `--nova-gray`       | `#636363` | Captions and secondary text on white                                      |
| white               | `#FFFFFF` | Team and Hardware backgrounds, text on navy                               |

Section rhythm: navy-deep hero, white Team, navy Software, white Hardware, navy-deep footer. Light blue means the ball, so it isn't used for decoration (no heading rules, card borders or section borders). Media sits flat with small corners, with no shadows or cards.

Fonts: **Archivo** (variable, with width and weight axes), self-hosted through Fontsource (`@fontsource-variable/archivo/wdth.css`, no Google Fonts requests). One family for everything: headings use the condensed width (`--width-condensed`, 72%) at heavy weights, and body text the normal width. Everything is in sentence case.

Tokens live in `src/styles/tokens.css`. Components use the role tokens (`--bg`, `--text`, `--accent`, `--link`, ...) rather than the raw palette.

**Contrast rule:** light blue `#3DB7E4` is only 2.3:1 on white, so it is never used for text on light backgrounds. Use it for lines, borders, and the ball, or for text on navy (6.7:1 or better). Links on light backgrounds are navy with an underline. Every text pairing in the tokens meets WCAG AA (4.5:1).

## Folder layout

```
src/
  main.tsx            # entry point
  App.tsx             # page: renders sections in order
  styles/             # tokens.css, global.css
  components/
    layout/           # page frame: Navbar, Hero, Trajectory (hero animation), Section, Footer
    blocks/           # section content: SectionBlocks (renders each section's body), MediaBlock
  hooks/              # useActiveSection (which section is on screen, for the nav)
  content/            # all site text and data (see below)
  lib/                # small helpers (asset URLs)
public/
  videos/             # self-hosted .mp4 files
  images/             # one folder per section: team/, software/, hardware/
```

## Data model

All content lives in typed TS files under `src/content/`; the types are in `src/content/types.ts`, so a missing field fails `pnpm typecheck`. Arrays are shown in the order they're written (no `order` fields).

| File          | Holds                                                                       |
| ------------- | --------------------------------------------------------------------------- |
| `site.ts`     | Site title, advisor, tagline, hero text                                     |
| `sections.ts` | The page's sections in order. The nav is built from this list.              |
| `team.ts`     | Team members (name and role)                                                |
| `drafts.ts`   | Lists everything still marked `draft`; printed to the console in `pnpm dev` |

- **SectionContent:** `id`, `navLabel`, `title`, `lead?`, `variant` (`light` / `dark`), `status`, `blocks`
- **Block** (union on `type`), rendered in order:
  - `text`: heading, paragraphs, optional `media` beside them
  - `media` (a standalone image fills the column); `gallery` (images side by side)
  - `team`: pulls from `team.ts`, with an optional `note` under the names (the advisor line)
- **Media** (union on `kind`): `image` needs `src` and `alt`; `video` needs `src` and `label`. `src` is a path inside `public/` with no leading slash; components turn it into a URL with `asset()` from `src/lib/asset.ts`.
- **TeamMember:** `name`, `position`

Every item has `status: 'draft' | 'final'`. Text in `[square brackets]` is placeholder copy.

**Section colors:** each section background (`light` = white, `dark` = navy) sets local variables (`--heading`, `--muted`, `--link-local`, `--frame`, `--frame-pad`) that blocks use, so they look right on either background without their own variants. Text blocks with media alternate sides within a section (media right, then left).

## Key boundaries

- **Content (`src/content/`)** owns all words, numbers, and media references. Components never hardcode copy.
- **Components (`src/components/`)** own layout and behavior only. They take typed props.
- **Static assets (`public/`)** are served as-is. URLs are still built from `import.meta.env.BASE_URL`, so the site keeps working if it ever moves under a sub-path.
- **CI/CD (`.github/workflows/`)** runs lint, type check, and build on PRs. It deploys to Pages on merge to `main`.
