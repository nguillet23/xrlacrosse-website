# Decisions

One line per major choice: `YYYY-MM-DD: <decision>, because <reason>`

- 2026-11-13: Use the standard project layout (project-scaffold skill), because it keeps plans, docs, and progress in predictable places
- 2026-11-13: Rebuild the site in React instead of continuing the Astro version, because the team found Astro hard to understand and maintain
- 2026-11-13: Use Vite + React + TypeScript (not Next.js or Astro with React parts), because it's the simplest React setup and the site is a single static page
- 2026-11-13: Host in a new repo, `xrlacrosse-nova/xrlacrosse-nova.github.io`, instead of the old site's repo (`nguillet23/SeniorLacrosseStory`, a personal account), because it starts clean without the Astro history, and that special repo name serves the site at the shortest URL, https://xrlacrosse-nova.github.io/, with no base path
- 2026-11-13: Turn off Pages on the old repo after cutover (no redirect), because only one site should be live
- 2026-11-13: Keep the old repo's GitHub rules (PR required, 1 approval, squash merge only, linear history, branch names `feature|fix|content|chore|docs/<slug>`), because they worked and a teammate reviews each change
- 2026-11-13: Port the old site's content and structure mostly as is, and add Timeline and Learnings sections, because the content already works and the new sections tell the story of the project
- 2026-11-13: Keep content in typed TS data files under `src/content/` (not Markdown), because text updates shouldn't require touching layout code and Nicholas does most of the editing, so type checks beat ease of editing for non-coders
- 2026-11-13: Self-host compressed `.mp4` videos in `public/videos/` (no Git LFS), carried over from the Astro plan, because Pages serves them directly and LFS files don't deploy to Pages
- 2026-11-13: Use Villanova colors from villanova.com (navy `#00205B`, deep navy `#020930`, light blue `#3DB7E4`, grays) instead of the old site's chalk/turf themes, because the site should look clearly like a Villanova project
- 2026-11-13: Use Barlow and Montserrat instead of villanova.com's DIN OT and Gotham, because those are paid fonts and the free ones look close
- 2026-11-13: One look only (Villanova colors), no dark mode toggle, because the navy and white sections already give contrast and it keeps the styling simple
- 2026-11-13: Timeline shows major milestones only, and Learnings are written as a team, because the site tells the project's story rather than logging every sprint
- 2026-11-13: Copied the 3 videos, 3 images, and the Astro migration plan out of `LacrosseWebsite_OLD`, then deleted that folder, because the media existed only in an unpushed commit and the plan was git-ignored; everything else (content on the `styles` branch, the Astro site on `main`) can be recovered by cloning `nguillet23/SeniorLacrosseStory`. Note: `xrlacrosse-nova/NovaXRLacrosse` is the Unity project, not the website
- 2026-11-13: Plain CSS with tokens and CSS Modules, no Tailwind, because it keeps the styling readable without another tool to learn
- 2026-11-13: Carry over two rules from the old site: Claude commits only when asked (otherwise it suggests a commit message), and nothing is pushed, merged, or deployed without the user's approval, because the user wants control over what goes live
- 2026-11-13: Use oxlint (the Vite template's default) instead of ESLint, because it needs no TypeScript plugin, so TypeScript 7 works without the version pin the old site needed
- 2026-11-13: Self-host fonts through Fontsource (Barlow Condensed, Montserrat) instead of linking Google Fonts, because it avoids a third-party request and works offline in `pnpm dev`
- 2026-11-13: Never use light blue for text on white, because it fails contrast (2.3:1); it's for accents and text on navy only
- 2026-11-13: Add `.gitattributes` forcing LF line endings, because Windows checkouts otherwise turn files to CRLF and `prettier --check` fails
- 2026-11-13: One ordered `sections.ts` list drives the nav, section order, headings, and backgrounds, and each section's body is a list of typed blocks, because adding or reordering a section should be a one-file change
- 2026-11-13: Old content was ported into the data files as-is (mostly bracketed placeholders, marked `draft`); the three videos were placed as best guesses (animation demo in Unity, midterm demo in Integration, player history in Testing) pending the team's confirmation
- 2026-11-13: Took the old site down before the new one is live (Pages deleted on `nguillet23/SeniorLacrosseStory`; repo unarchived, changed, and re-archived), because it was deployed with the wrong base path and showed up unstyled; a broken page is worse than none
- 2026-11-13: Don't deploy (task 16) or push media anywhere public (task 4a) until the teammates have signed off and the videos' audio is settled (sound may be removed), because the user wants both cleared before anything goes live
- 2026-11-13: Resize photos to 1600 px on the long side (JPEG quality 82, rotation baked in, metadata stripped) and overwrite them in place, because full-size phone photos were 3–4.5 MB each; the originals stay in git history
- 2026-11-13: Leave video compression until the audio decision (task 9a), because both need a re-encode and doing it once avoids a second quality loss
- 2026-11-13: CI link check scans `src/content/` and the docs, not `dist/`, because React renders the page in the browser so the built HTML holds almost no links; a separate `check:assets` script covers local media paths
- 2026-11-13: Lighthouse CI saves reports as workflow artifacts (`filesystem` target) instead of Google's temporary public storage, because nothing about the site goes public during the deploy hold; budgets follow the PRD (≥ 90 performance, accessibility, best practices; SEO is a warning)
- 2026-11-13: Videos play muted by default (viewers can unmute with the controls) and were re-encoded once to 720p H.264 (CRF 24, AAC 96 kbps, faststart): 71 MB → 29 MB, because they play in a column narrower than 720p and the audio decision was "mute"; originals stay in git history. Use the same settings for future videos
- 2026-11-13: The three current video placements (animation demo in Unity, midterm demo in Integration, player history in Testing) are confirmed; a final ending-demo video will be added later (task 18)
- 2026-12-11: The site now has only two videos: the midterm demo (Integration) and the final presentation demo (Results, replacing the product-showcase placeholder); the animation demo and player history videos were removed (still in git history), to keep the page focused on the two milestone demos
