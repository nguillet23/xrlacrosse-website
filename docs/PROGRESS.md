# Progress

Newest entry first. A few lines each: what got done, what's next, any blockers.

## 2026-12-12 (fluid width)

- The design now scales with the screen up to a cap (user request). `--content-width` in `tokens.css` is `clamp(72rem, 40rem + 45vw, 95rem)`, and `html` font size in `global.css` is `clamp(100%, 0.5rem + 0.6vw, 125%)`, so rem-based type, spacing and the column grow together from about 1270px wide. Below that nothing changes. The hero graphic's max width went from 36rem to 48rem.
- Checked at 360, 768, 1280, 1920 and 2560px: no horizontal overflow; the column is 1723px at 1920 and 1980px at 2560. Format, lint, types and build pass.
- Next: user review on a large monitor and a phone.

## 2026-12-12 (plans folder, README)

- Moved `plans/` to `docs/plans/` and gitignored it (local only now); updated the session-start hook, CLAUDE.md and `.prettierignore`.
- README rewritten as a short description of the project: what's on the site, the team and advisor, and links to the live site and the project code.
- Removed the empty `tests/` folder (no test runner).

## 2026-12-12 (animations)

- Added small animations (user request): section headers and blocks fade up the first time they scroll into view (`Reveal` + `useInView`), the hero headline, subtitle and lead rise in one after another, images zoom 2% on hover (not videos), and the active nav link gets an underline that grows in (wide screens). Smooth scrolling was already on. Everything is off under reduced motion; reveals also show when printing.
- Checked: typecheck, lint, format, assets, build; Lighthouse 0.93 to 0.94 performance, 1.0 for the rest; all 11 reveal blocks show after scrolling in the built site.
- Footer now links to the project repo (https://github.com/xrlacrosse-nova/NovaXRLacrosse, public) beside "Back to top"; the URL lives in `site.repo`. The hero also has a white "View the code on GitHub" button under the lead (`hero.action`), which rises in after the lead.
- Hero graphic made taller (viewBox 640x560) with a bigger goal (350x390), so it fills more of the space beside the headline; the shot still ends in the top corner.
- Next: user review in the browser.

## 2026-12-12 (visual redesign)

- Applied `plans/Current_Plans/visual-redesign.md` on `docs/remove-astro-references` (user request, not a new branch). One font (Archivo, condensed headings), sentence case, huge section titles with the lead beside them, navy Software section, no cards, avatars, shadows or blue decorative rules. The team is a plain row of names and roles. Hardware media alternates sides.
- Hero headline is now "XR Lacrosse" with the full name under it; the eyebrow was cut. Captions cut: Final demo, overview diagram, headset photo (removed, repeated the heading), final mount. No paragraph text changed.
- Removed the unused `photo` field from `TeamMember` (no avatars any more).
- "Advised by Professor Jupina" moved from the Team section lead to a line under the team names (user request), through a new optional `note` on the `team` block.
- Checked: typecheck, lint, format, assets, build; Lighthouse 0.93 performance, 1.0 for the rest; contrast on navy 8.2:1 or better for muted text.
- Next: user review of screenshots; move the plan to `Past_Plans` once approved.

## 2026-12-12 (project overview diagram)

- Software "How it works" is now the project overview diagram from the final presentation (slide 6, System Description) instead of four text cards. It is saved as `images/software/project-overview.jpg`: 2560 px wide, 344 KB, with metadata stripped.
- Removed the `cards` block type, which nothing uses anymore.
- To check: whether the diagram's "NovaXR Lacrosse" title and "To build" footer are OK on the public site, and whether its text is readable on phones.

## 2026-12-11 (photos and final content)

- The page is now three sections: Team, Software, Hardware. Copy comes from the final report and presentation. Problem, System, Testing, Results, Timeline and Learnings were tried and then removed by request, along with their code (metrics, testimonials, timeline, learnings, specs).
- Team: full-width group photo, member cards (David, Will, Nick), then the final demo video.
- Software: Unity text with a headset capture, "How it works" cards, and a `gallery` row with the heatmap and shot trails captures from the final slides.
- Hardware: headset text and photo, and the tool-free mount text with the final mount photo.
- Removed unused media: the midterm video and poster, `ZipTie.jpeg` and `Environment.jpeg` (still in git history). All images are under 400 KB with metadata stripped.
- Next: team review of the copy before anything goes public.

## 2026-12-11 (GitHub repo)

- Created the private repo https://github.com/nguillet23/xrlacrosse-website (no organization) and pushed; the local branch is now `main`.
- No rulesets yet and no deploy. CI ran on the first push to `main`. The public `.github.io` repo still waits on teammate sign-off (9b).

## 2026-11-13 (video audio and re-encode)

- Audio decision: mute. Videos now start muted (`muted` on the player); the sound is kept so viewers can unmute. Task 9a done.
- Re-encoded all three to 720p (CRF 24, faststart, metadata stripped): 71 MB → 29 MB. A 1:1 frame crop showed only slight softening, invisible at on-page size. Durations unchanged.
- Checked in a browser: all 3 videos load at 1280×720, report `muted`, no errors.
- Video placements confirmed. Added task 18 for the final ending-demo video.
- The deploy hold now waits only on teammate sign-off (9b).

## 2026-11-13 (asset URLs and CI)

- Task 4 done: the built site serves every asset (JS, CSS, fonts, 3 photos, 3 posters, 3 videos) with 200 at `/`; a test build under `/subtest/` prefixed the HTML, CSS, and `asset()` URLs correctly.
- Added `.github/workflows/ci.yml`: format, lint, type check, `check:assets`, build; lychee link check on content and docs; Lighthouse on the build. Added `lighthouserc.json`, `.lycheeignore` (old site and not-yet-live new site), and `scripts/check-assets.mjs`.
- Local Lighthouse (3 runs, mobile): performance 95–100, accessibility/best practices/SEO 100.
- Task 15 can't finish until the repo exists (4a) and a PR runs it; after the first run, make the check names required in the `main` ruleset. Remove the new-site line from `.lycheeignore` after the first deploy.

## 2026-11-13 (hero animation)

- Added `Trajectory`: an SVG shot that draws itself into the top corner of a goal, then the ball pops in and the net jolts. Plays once on load (about 2 s); with reduced motion it shows the finished shot, no animation. Task 12 done.
- Checked at 1280px and 375px, with and without reduced motion.

## 2026-11-13 (media)

- Photos resized to 1200×1600 with rotation applied and metadata removed: 11 MB → 736 KB total. Task 9 done.
- Added a poster frame for each video (`public/images/posters/`), so players show a picture before playback.
- Videos are still 71 MB total (1080p, with audio); they'll be re-encoded once the audio decision is made (task 9a).

## 2026-11-13 (timeline and learnings)

- Timeline: milestones on a vertical light-blue line with a dot per entry (date, title, summary, optional media). Learnings: cards grouped under Technical, Teamwork, Process. Tasks 10 and 11 done.
- Checked at 1280px and 375px: 6 milestones and 4 learnings render, no horizontal scroll.
- Both still hold placeholder text; real dates and lessons are task 13.

## 2026-11-13 (section content)

- Section bodies now render from `sections.ts`: text with media beside it, cards, specs, images/videos/placeholders (`MediaBlock`), links, metrics, testimonials, and team (initials avatars until photos exist). Task 8 done. Timeline and Learnings blocks render nothing yet (tasks 10, 11).
- Fixed in browser review: portrait photos sat in full-width navy letterbox boxes (now sized to the photo); the GitHub button on the navy Results section had light-blue text on white (contrast fail).
- All 3 photos and 3 videos load; no horizontal scroll at 1280px or 375px.
- Photos are 3–4.5 MB each (up to 5712 px); task 9 now covers resizing them.
- Deploy hold: nothing goes live (no public repo push, no Pages deploy) until the teammates sign off and the video audio is decided (tasks 9a, 9b).

## 2026-11-13 (old site taken down)

- The old live site (https://nguillet23.github.io/SeniorLacrosseStory/) loaded with no styling: its deployed build looked for files under `/NovaXRLacrosse/`, the repo's old name. Turned off its Pages; the URL now returns 404. The repo was archived, so it was unarchived, changed, and re-archived.
- Until the React site deploys (tasks 4a, 16), there is no live project site.

## 2026-11-13 (content model)

- Added content types (`src/content/types.ts`) and data files: `site`, `sections`, `metrics`, `testimonials`, `team`, `timeline`, `learnings`, plus `drafts.ts` (lists placeholder items in the dev console) and `lib/asset.ts`. Task 7 done.
- Ported the old site's content from `nguillet23/SeniorLacrosseStory` (`styles` branch). It's mostly placeholders: 29 draft items. Timeline (6 milestones) and Learnings (4) are outlines to fill in.
- The old site's 5 extra photos turned out to be the same 3 photos we already had; no new images.
- Nav, section titles, leads, and backgrounds now come from `sections.ts`; block rendering is task 8.
- Open: confirm where the three videos belong and what each one shows.

## 2026-11-13 (old repo correction)

- Correction: the old Astro site lives in `nguillet23/SeniorLacrosseStory` (live at https://nguillet23.github.io/SeniorLacrosseStory/), not `xrlacrosse-nova/NovaXRLacrosse`, which is the Unity project and has no Pages site. Fixed DECISIONS, PRD, and TASKS (cutover now targets the right repo).
- Checked what deleting `LacrosseWebsite_OLD` lost: nothing needed. Old content is on the remote `styles` branch; only the local `React` branch (README/gitignore/ruleset) and one CI tweak are gone.

## 2026-11-13 (layout)

- Added layout components: Navbar (sticky; highlights the current section; menu button below 72rem that closes on link click or Escape), Hero, Section (light/alt/dark backgrounds, light-blue rule under headings), Footer, and a skip link. Nav labels live in `src/content/site.ts`. Task 6 done.
- `useActiveSection` picks the last section whose top has passed one-third of the way down the screen (the first version used the screen's middle and highlighted the wrong link when sections were short).
- Tested in a browser at 1280px and 375px: every nav link highlights its section, the bottom of the page highlights Team, no horizontal scroll, skip link appears on Tab.
- Next: content types and data files (task 7).

## 2026-11-13 (design tokens)

- Added `src/styles/tokens.css` (Villanova palette, role colors, type scale, spacing, layout, motion with reduced-motion support) and rewrote `global.css` on top of it. Fonts self-hosted via Fontsource. Task 5 done.
- Placeholder page now previews the look; checked at 1280px and 375px (no horizontal scroll). All text color pairs pass WCAG AA.
- Added `.gitattributes` (LF line endings).
- Next: layout components: Navbar with active section, Section, Footer (task 6).

## 2026-11-13 (scaffold)

- Scaffolded Vite 8 + React 19 + TypeScript 7 (strict) with oxlint and Prettier; placeholder page, Villanova favicon, folders for `components/`, `content/`, `styles/`. Task 3 done.
- `pnpm typecheck`, `lint`, `format:check`, and `build` all pass; `pnpm preview` serves the page and media.
- Next: design tokens and global styles (task 5), or create the GitHub repo (task 4a) when ready.

## 2026-11-13 (CLAUDE.md and README)

- Filled in CLAUDE.md (stack, planned commands, conventions, git rules) and README (setup, checks, content editing, contributing). Task 2 done.
- Next: scaffold Vite + React + TS (task 3). The commands in both files assume the scripts `dev`, `build`, `preview`, `typecheck`, `lint`, `format`, and `format:check`.

## 2026-11-13 (repo and cleanup)

- New repo will be `xrlacrosse-nova/xrlacrosse-nova.github.io` (site at https://xrlacrosse-nova.github.io/). No deadline; one look (Villanova colors); timeline = major milestones; learnings written as a team.
- Copied 3 videos and 3 images into `public/` and the Astro migration plan into `plans/Past_Plans/`, then deleted `LacrosseWebsite_OLD` locally (an empty folder may remain until Windows releases it).
- Teammates aren't in the GitHub org yet (task 4b).
- Next: CLAUDE.md and README (task 2), then the Vite scaffold (task 3).

## 2026-11-13 (docs)

- Filled in PRD, ARCHITECTURE, DECISIONS, and TASKS: React (Vite + TS) rebuild of the Astro site, same repo and URL, same content plus new Timeline and Learnings sections.
- Decided on a new repo (`xrlacrosse-nova/LacrosseWebsite`) with the old GitHub rules; the old site's Pages gets turned off at cutover. Content stays in TS data files.
- Next: fill in CLAUDE.md and README, then scaffold Vite (tasks 2 and 3).

## 2026-11-13

- Scaffolded the project.
- Next: fill in `docs/PRD.md`.
