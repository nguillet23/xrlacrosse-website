# CLAUDE.md

Guidance for Claude Code when working in **LacrosseWebsite_React**.

## What this is

Project website for the XR Lacrosse Goalie Training senior design project (Villanova). It's a single scrolling page that shows the project (Unity, Hardware, Integration, Testing, Results), its timeline, and what the team learned. This rebuilds the old Astro site in React.

- Repo: `xrlacrosse-nova/xrlacrosse-nova.github.io` (not created yet, see `docs/TASKS.md` 4a)
- Live URL: https://xrlacrosse-nova.github.io/

Full requirements: `docs/PRD.md`. Architecture and design tokens: `docs/ARCHITECTURE.md`.

## Stack

- Vite + React + TypeScript (strict)
- Plain CSS: design tokens in `src/styles/tokens.css`, CSS Modules per component. No Tailwind.
- pnpm, Node 22 LTS
- oxlint (linting), Prettier (formatting)
- GitHub Pages through GitHub Actions

## Commands

- Install: `pnpm install`
- Run: `pnpm dev` (http://localhost:5173/)
- Build: `pnpm build` (output in `dist/`), then `pnpm preview` to test the built site
- Type check: `pnpm typecheck`
- Lint and format: `pnpm lint`, `pnpm format:check`, `pnpm format`
- Asset check: `pnpm check:assets` (every media path in `src/content/` exists in `public/`)
- Lighthouse: `npx @lhci/cli@0.15.x autorun` after a build (budgets in `lighthouserc.json`)
- CI: `.github/workflows/ci.yml` (format, lint, types, assets, build, lychee link check, Lighthouse)
- Test: no test runner yet

## Conventions

- **Content goes in `src/content/`, not components.** All text, numbers, and media references live in typed TS data files there. Components take typed props and never hardcode copy.
- **Media needs text alternatives.** Images need `alt` and videos need `label`. The `MediaBlock` type enforces this.
- **Asset URLs** are built from `import.meta.env.BASE_URL`, never hardcoded like `/videos/x.mp4`.
- **Colors and fonts** come only from the tokens in `tokens.css` (Villanova palette, Barlow and Montserrat). Don't add raw hex values in components. The site has one look, with no dark mode.
- **Naming:** components in `PascalCase.tsx` with a matching `PascalCase.module.css`. Content files in `camelCase.ts`.
- **Videos** are compressed `.mp4` files in `public/videos/`, under 50 MB each. No Git LFS.
- Respect `prefers-reduced-motion` for any animation.

## Don't touch

- `.env` (real secrets; never read or commit it)
- `dist/` and `node_modules/` (generated)
- `pnpm-lock.yaml`: let pnpm update it, never edit it by hand
- `plans/Past_Plans/`: archived reference (including the old Astro plan), don't edit

## Git

- Commit only when the user asks. When finishing work without being asked to commit, suggest a commit message (short, imperative subject) and the files to include.
- **Never push, merge, or deploy without the user's explicit approval.** No media goes live until the user says so.
- Once the GitHub repo exists: `main` is protected (PR required, 1 approval, squash merge only, linear history, no force push). Branch names must match `feature|fix|content|chore|docs/<lowercase-slug>`.

## Workflow

- Start a session by reading `docs/PROGRESS.md` and `docs/TASKS.md`.
- Plans live in `plans/`: `Future_Plans/Unreviewed` → `Future_Plans/Reviewed` → `Current_Plans` → `Past_Plans`. Move files; don't copy them.
- Log major choices in `docs/DECISIONS.md` (one line, with the reason).
- End a session by adding a short entry to `docs/PROGRESS.md`.
