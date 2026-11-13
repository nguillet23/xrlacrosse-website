# Decisions

One line per major choice: `YYYY-MM-DD: <decision>, because <reason>`

- 2026-11-13: Use the standard project layout (project-scaffold skill), because it keeps plans, docs, and progress in predictable places
- 2026-11-13: Rebuild the site in React instead of continuing the Astro version, because the team found Astro hard to understand and maintain
- 2026-11-13: Use Vite + React + TypeScript (not Next.js or Astro with React parts), because it's the simplest React setup and the site is a single static page
- 2026-11-13: Host in a new repo, `xrlacrosse-nova/LacrosseWebsite`, instead of the old `NovaXRLacrosse` repo, because it starts clean without the Astro history; the URL becomes https://xrlacrosse-nova.github.io/LacrosseWebsite/
- 2026-11-13: Turn off Pages on the old repo after cutover (no redirect), because only one site should be live
- 2026-11-13: Keep the old repo's GitHub rules (PR required, 1 approval, squash merge only, linear history, branch names `feature|fix|content|chore|docs/<slug>`), because they worked and a teammate reviews each change
- 2026-11-13: Port the old site's content and structure mostly as is, and add Timeline and Learnings sections, because the content already works and the new sections tell the story of the project
- 2026-11-13: Keep content in typed TS data files under `src/content/` (not Markdown), because text updates shouldn't require touching layout code and Nicholas does most of the editing, so type checks beat ease of editing for non-coders
- 2026-11-13: Self-host compressed `.mp4` videos in `public/videos/` (no Git LFS), carried over from the Astro plan, because Pages serves them directly and LFS files don't deploy to Pages
- 2026-11-13: Use Villanova colors from villanova.com (navy `#00205B`, deep navy `#020930`, light blue `#3DB7E4`, grays) instead of the old site's chalk/turf themes, because the site should look clearly like a Villanova project
- 2026-11-13: Use Barlow and Montserrat instead of villanova.com's DIN OT and Gotham, because those are paid fonts and the free ones look close
- 2026-11-13: Plain CSS with tokens and CSS Modules, no Tailwind, because it keeps the styling readable without another tool to learn
- 2026-11-13: Carry over two rules from the old site: Claude never commits or pushes (it suggests a commit message instead), and nothing is merged or deployed without the user's approval, because the user wants control over what goes live
