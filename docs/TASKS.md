# Tasks

Status: `todo` | `doing` | `done` | `dropped`

| #   | Task                                                                                  | Status                | Done when                                                                             |
| --- | ------------------------------------------------------------------------------------- | --------------------- | ------------------------------------------------------------------------------------- |
| 1   | Write the PRD and docs                                                                | done                  | `docs/PRD.md`, `ARCHITECTURE.md`, `DECISIONS.md` have no TODOs left                   |
| 2   | Fill in CLAUDE.md and README (stack, commands, rules)                                 | done                  | No TODOs left in either file                                                          |
| 3   | Scaffold Vite + React + TS with pnpm, oxlint, Prettier                                | done                  | `pnpm dev`, `pnpm build`, `pnpm lint` all run clean                                   |
| 4   | Check asset URLs use `import.meta.env.BASE_URL` (base stays `/`)                      | todo                  | `pnpm preview` serves the page and all assets at `/`                                  |
| 4a  | Create `xrlacrosse-nova/xrlacrosse-nova.github.io` on GitHub, push, add rulesets      | todo                  | Repo exists, `main` is protected, branch naming is enforced                           |
| 4b  | Add David and William to the `xrlacrosse-nova` org with write access                  | todo                  | Both can approve PRs on the new repo                                                  |
| 5   | Design tokens and global styles (Villanova colors)                                    | done                  | `tokens.css` holds the Villanova palette and fonts from ARCHITECTURE.md, plus spacing |
| 6   | Layout: Navbar (with active section), Section, Footer                                 | done                  | Nav links scroll to sections and highlight the current one                            |
| 7   | Content types and data files in `src/content/`                                        | done                  | All types from ARCHITECTURE.md exist; `tsc` passes                                    |
| 8   | Render section blocks (text, cards, specs, media, links, metrics, testimonials, team) | todo                  | Every section renders its blocks from `src/content/`                                  |
| 9   | Move media (3 videos, 3 images) into `public/`                                        | doing (files copied)  | All media load in `pnpm preview` with alt text and labels                             |
| 10  | Build the Timeline section (major milestones)                                         | todo                  | Timeline renders entries in order and works on phones                                 |
| 11  | Build the Learnings section (team-written)                                            | todo                  | Learnings render from data, grouped if categories are used                            |
| 12  | Hero animation (shot trajectory)                                                      | todo                  | Plays once on load; skipped with reduced motion                                       |
| 13  | Write real Timeline and Learnings content                                             | todo                  | No `draft` entries left in either                                                     |
| 14  | Replace placeholder metrics, testimonials, and team photos (after testing)            | todo                  | No `XX` values or bracketed notes left                                                |
| 15  | CI workflow (lint, type check, build, Lighthouse, links)                              | todo                  | Runs on a PR and passes                                                               |
| 16  | Deploy workflow to GitHub Pages                                                       | todo                  | Merging to `main` publishes the site                                                  |
| 17  | Cutover: retire the Astro site                                                        | doing (old Pages off) | New site is live; old site is down (done 2026-11-13)                                  |
