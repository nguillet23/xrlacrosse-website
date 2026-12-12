# XR Lacrosse Goalie Training: Project Website

Project website for the XR Lacrosse Goalie Training senior design project at Villanova University. It introduces the team and shows the software and hardware we built.

**Live site:** https://xrlacrosse-nova.github.io/

## Team

- Nicholas Guillet: Software Lead
- David Sadasivam: Hardware Lead
- William Macleod: Animation and Gameplay Lead

## Built with

Vite, React, TypeScript, and plain CSS, deployed to GitHub Pages with GitHub Actions.

## Getting started

You need Node 22 and pnpm.

1. Copy `.env.example` to `.env` and fill in the values (none are needed yet).
2. Install: `pnpm install`
3. Run: `pnpm dev`, then open http://localhost:5173/
4. Build: `pnpm build`, then `pnpm preview` to check the built site

## Checks

There's no test runner yet. Before opening a PR, run:

```
pnpm typecheck
pnpm lint
pnpm format:check
pnpm check:assets
pnpm build
```

CI (`.github/workflows/ci.yml`) runs the same checks on every pull request, plus a link check (lychee) and Lighthouse (budgets in `lighthouserc.json`). To run Lighthouse locally after a build: `npx @lhci/cli@0.15.x autorun`.

## Editing content

All site text lives in `src/content/`. To change words or media, edit those files and leave the components alone. Put images in the section's folder under `public/images/` (`team/`, `software/`, `hardware/`; lowercase kebab-case `.jpg`) and videos in `public/videos/` (compressed `.mp4`, under 50 MB).

## Contributing

`main` is protected: open a PR from a branch named `feature/…`, `fix/…`, `content/…`, `chore/…`, or `docs/…`. Each PR needs one approval and is squash-merged.

## Docs

- `docs/PRD.md`: what the site must do
- `docs/ARCHITECTURE.md`: stack, folder layout, data model, colors
- `docs/DECISIONS.md`: why things are the way they are
- `docs/TASKS.md`: what's left
- `docs/PROGRESS.md`: session log
