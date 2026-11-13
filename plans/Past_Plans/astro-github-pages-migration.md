# Plan: Migrate to Astro + GitHub Pages (GitHub-Powered Site)

## 1. Summary

Convert the current hand-written static site (`index.html` + `css/style.css` + `js/script.js`) into an **Astro** project, written in **TypeScript**, with content kept in **Markdown/MDX**, built and deployed by **GitHub Actions** to **GitHub Pages**. Every `git push` to `main` rebuilds and publishes the site. Hosting is free and the repo is the only moving part.

## 2. Current State (what we're migrating)

| Item | Today |
|---|---|
| Pages | One page, `index.html` (~465 lines), with six sections: hero, unity, trackers, integration, testing, finale, plus nav and footer |
| Styling | `css/style.css`, ~1,086 lines of plain CSS (light/dark section themes, grids, cards) |
| JS | `js/script.js`, ~390 lines of vanilla JS: mobile menu, active-nav highlight, smooth scroll, scroll-reveal, counters, ripple, parallax, scroll-to-top |
| Content | Almost all placeholder text (`.placeholder-text`, `.placeholder-media*`), hardcoded in HTML |
| Media | `images/` and `videos/` are empty |
| Build/deploy | None |
| Branches | `main` and `React` (current), with only "new files" committed |

**Pain points this migration fixes:**
- Content is buried in markup, so filling in ~40 placeholders means editing HTML.
- The section structure is repeated by hand (`two-column`, `feature-card`, `metric-card`, and so on), so there are no reusable components.
- No image optimization, no video strategy, no CI, no link or accessibility checks.
- One 1,000+ line global stylesheet and one global script.

## 3. Recommendation and Why

### Chosen stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | **Astro 5.x** (static output) | Built for content-driven sites. It ships zero JS by default and has first-class GitHub Pages support. |
| Language | **TypeScript** (strict) | Typed content schemas and component props. |
| Content | **Astro Content Collections** (Markdown/MDX + Zod schema) | The team edits `.md` files, not HTML. Missing or invalid fields fail the build. |
| Styling | **Fresh redesign** with design tokens and scoped component styles. Tailwind is optional. | Decision: the team wants a redesign, not a port of the current look. |
| Interactivity | **Small vanilla TS modules** (or Astro `<script>`) | The existing JS is DOM-only effects. No framework is needed. |
| Images | `astro:assets` (`<Image/>`) | Automatic WebP/AVIF, sizing, and lazy loading. |
| Video | Self-hosted `.mp4` files (supplied later), compressed, under 50 MB each | See the video note in §7. |
| Hosting | **GitHub Pages** via the official `withastro/action` workflow | Free and integrated with the repo. |
| Package manager | **pnpm** (or npm) with a lockfile and Node 22 LTS | Reproducible CI builds. |
| Quality | ESLint, Prettier, `astro check`, Lighthouse CI, link checker | Run in the same GitHub Actions pipeline. |

### Why not the alternatives

- **React (Vite or Next.js):** The `React` branch suggests this was considered. For a mostly static showcase, React ships a runtime for no benefit, and Next static export on Pages needs more configuration. If React components are wanted later (for example an interactive controller-input viewer), Astro supports them as isolated "islands" (`@astrojs/react`), so nothing is lost by starting with Astro.
- **Jekyll:** It is the native Pages option, but it is Ruby-based, weaker for components, and has an older ecosystem.
- **Hugo / Eleventy:** Both are solid. Astro is a better fit for reusable components with typed props, which this site's repeated card and grid patterns need.
- **Staying plain HTML:** Fine for one page, but it doesn't scale and the content stays tangled in markup.

## 4. Target Project Structure

```
LacrosseWebsite/
├── .github/
│   └── workflows/
│       ├── deploy.yml          # build + deploy to Pages on push to main
│       └── ci.yml              # PR checks: astro check, lint, build, links
├── public/
│   ├── favicon.svg
│   └── videos/                 # small self-hosted clips only
├── src/
│   ├── assets/images/          # optimized via astro:assets
│   ├── components/
│   │   ├── Navbar.astro
│   │   ├── Footer.astro
│   │   ├── Section.astro       # light / dark / finale variants
│   │   ├── FeatureCard.astro
│   │   ├── SpecCard.astro
│   │   ├── MetricCard.astro    # + counter animation
│   │   ├── MediaBlock.astro    # image | video | embed | placeholder
│   │   ├── Testimonial.astro
│   │   └── TeamMember.astro
│   ├── content/
│   │   ├── config.ts           # Zod schemas
│   │   ├── sections/           # one .md(x) per section (unity, hardware, ...)
│   │   ├── metrics/            # testing metrics (json/yaml)
│   │   ├── team/               # one file per member
│   │   └── testimonials/
│   ├── layouts/BaseLayout.astro   # <head>, SEO, fonts, scripts
│   ├── pages/
│   │   ├── index.astro         # composes sections from collections
│   │   └── 404.astro
│   ├── scripts/                # ported from js/script.js, one module per feature
│   └── styles/
│       ├── tokens.css          # colors, spacing, type scale as CSS variables
│       ├── global.css          # reset, base, utilities
│       └── (component styles live inside each .astro file)
├── astro.config.mjs
├── tsconfig.json
├── package.json
├── pnpm-lock.yaml
├── eslint.config.js
├── .prettierrc
├── .gitignore
└── README.md
```

## 5. Phased Migration Steps

### Step Overview (checklist)

- [ ] **0. Prep:** create `astro-migration` from `main`, delete `React`, confirm Node 22 and pnpm.
- [ ] **1. Scaffold:** Astro + strict TS, set `site`/`base`/`output: 'static'`, add MDX, sitemap, check, ESLint, Prettier, update `.gitignore`. Done when `pnpm dev` and `pnpm build` work.
- [ ] **2. Redesign layout and styles:** agree design direction, define `tokens.css`, build `BaseLayout.astro` and `global.css`, render navbar, footer and one sample section at 375 / 768 / 1280 px, get team sign-off.
- [ ] **3. Componentize:** Navbar, Section, FeatureCard, SpecCard, MetricCard, MediaBlock, Testimonial, TeamMember. Remove inline styles, use a real `<button>` for the hamburger, require `alt` text.
- [ ] **4. Content into Markdown/data:** Zod schemas, one MDX file per section, placeholders kept as `draft` TODOs, `index.astro` and nav generated from collections, build warning for draft content.
- [ ] **5. Port the JavaScript:** CSS smooth scroll, `IntersectionObserver` modules (nav highlight, reveal, navbar effect), mobile menu and counter modules, honor `prefers-reduced-motion`.
- [ ] **6. Media pipeline:** `<Image/>` for images, compressed self-hosted `.mp4` files with posters, SVG diagrams.
- [ ] **7. CI/CD:** `deploy.yml` (build + deploy on push to `main`), `ci.yml` (lint, `astro check`, build, link check, Lighthouse budgets), Pages source set to GitHub Actions, add required status checks.
- [ ] **8. Quality, SEO, accessibility:** meta/OG tags, sitemap, `robots.txt`, heading order, skip link, contrast, keyboard walkthrough, real contact links, confirm copyright wording.
- [ ] **9. Docs and cutover:** rewrite README with edit guide, merge to `main`, verify the live URL under the base path, delete old `css/`, `js/` and root `index.html`, optional custom domain.

Details for each phase follow.

### Phase 0: Prep (about 15 min)
1. Pages URL (decided): project site at `https://xrlacrosse-nova.github.io/NovaXRLacrosse/`, so `site: 'https://xrlacrosse-nova.github.io'` and `base: '/NovaXRLacrosse'`. A custom domain can come later (`public/CNAME`, drop `base`).
2. Branches (decided): create `astro-migration` from `main` and do the work there, then delete the `React` branch, which holds no real code.
3. Confirm Node 22 LTS and pnpm are installed locally.

### Phase 1: Scaffold
1. `pnpm create astro@latest` in a temp folder (strict TS, no sample content), then move the config into the repo root.
2. Set `astro.config.mjs`: `site`, `base`, `output: 'static'`, `trailingSlash: 'always'`.
3. Add `@astrojs/mdx`, `@astrojs/sitemap`, and `@astrojs/check`.
4. Add the Prettier, ESLint (with `eslint-plugin-astro` and `jsx-a11y`) and `.editorconfig` configs.
5. Update `.gitignore`: `node_modules/`, `dist/`, `.astro/`, `.env*`.
6. **Exit criteria:** `pnpm dev` serves an empty layout and `pnpm build` succeeds.

### Phase 2: Redesign layout and styles
The team chose a redesign, so the old `style.css` is a reference for structure only, not something to port.
1. Settle the design direction first (mood, palette, type pairing, imagery style). Use the `frontend-design` skill for this. Capture it as a short brief and get team sign-off before building.
2. Define the design in `tokens.css` as CSS custom properties: colors (light and dark), type scale, spacing, radii, shadows, motion.
3. Create `BaseLayout.astro` with the `<head>`, plus Open Graph, Twitter, canonical, and favicon tags.
4. Write `global.css` (reset, base typography, utilities) and scoped `<style>` blocks inside each component.
5. Check that the section order and content hierarchy from `index.html` still make sense under the new design. Change them deliberately if they don't.
6. **Exit criteria:** navbar, footer, and one sample section render in the new design at 375 / 768 / 1280 px, and the team approves it.

### Phase 3: Componentize
Convert repeated markup into components with typed props. Each row below replaces many hand-written copies:

| Current markup | Component |
|---|---|
| `<nav class="navbar">` | `Navbar.astro` (links come from one array) |
| `section.section.section-light/dark/finale` | `Section.astro` (`variant` prop) |
| `.feature-card`, `.feature-item` | `FeatureCard.astro` |
| `.spec-card` | `SpecCard.astro` |
| `.metric-card` | `MetricCard.astro` |
| `.placeholder-media*` | `MediaBlock.astro` (renders a placeholder until real media is supplied) |
| `.testimonial-card` | `Testimonial.astro` |
| `.team-member` | `TeamMember.astro` |

Also fix existing markup issues while porting:
- Remove inline `style=""` attributes (for example `margin-top: 2rem`) and use classes.
- Use real `<button>` for the hamburger with `aria-expanded` and `aria-controls`.
- Add `alt` text requirements to the image props (required in the TS type).

### Phase 4: Move content into Markdown and data
1. Define Zod schemas in `src/content/config.ts` for `sections`, `team`, `testimonials`, and `metrics`.
2. Create one MDX file per section (`unity.mdx`, `hardware.mdx`, `integration.mdx`, `testing.mdx`, `finale.mdx`). Frontmatter holds title, lead, nav label, and theme. The body holds prose.
3. Keep every current placeholder as an explicit `TODO` in content (`status: draft` in frontmatter) so nothing is lost.
4. Build `index.astro` to query the collections, sort by an `order` field, and render sections. Nav links are generated from the same collection.
5. Add a **build warning (not an error)** that lists any content still marked `draft` or `TODO`.

### Phase 5: Port the JavaScript
Port `js/script.js` into small typed modules in `src/scripts/`. Drop or replace the effects that CSS can do natively:

| Existing behavior | New approach |
|---|---|
| Smooth scroll | CSS `scroll-behavior: smooth` plus `scroll-margin-top` (delete JS) |
| Active nav highlight on scroll | `IntersectionObserver` module (replaces the scroll handler) |
| Scroll reveal | `IntersectionObserver` module, or CSS scroll-driven animations with a fallback |
| Navbar scroll effect | Same observer, using a sentinel element |
| Mobile menu | Small module with `aria-expanded`, Esc to close, and focus handling |
| Counter animation | Module used only by `MetricCard` |
| Parallax, ripple, scroll-to-top | Keep only if wanted. Parallax and ripple are optional polish. |
| Lazy image loading | Delete (replaced by `<Image loading="lazy">`) |
| Throttled scroll | Delete (observers make it unnecessary) |

All effects must respect `prefers-reduced-motion`. The current script doesn't appear to.

### Phase 6: Media pipeline
1. Put images in `src/assets/images/` and use `<Image/>` or `<Picture/>` for automatic modern formats and responsive sizes.
2. Hero and demo videos: the team will supply `.mp4` files later and they will be self-hosted in `public/videos/`. Compress each one (H.264, 1080p or lower, ideally under 50 MB; GitHub blocks files over 100 MB and the whole Pages site should stay under 1 GB). Keep the originals out of the repo. If a clip is too big, fall back to a YouTube/Vimeo embed for that clip.
3. Use `poster` images, `preload="none"` or `metadata`, and `muted playsinline` for any autoplay. Add captions or a transcript where there is speech.
4. Add the system diagrams (architecture and data flow) as SVG where possible. They stay crisp and are tiny.

### Phase 7: CI/CD with GitHub Actions
`.github/workflows/deploy.yml` (on push to `main`, plus manual dispatch):
1. Checkout, then `pnpm/action-setup`, then `actions/setup-node` with the pnpm cache.
2. `pnpm install --frozen-lockfile`
3. `pnpm astro check`, then `pnpm build`
4. `withastro/action` followed by `actions/deploy-pages`

`.github/workflows/ci.yml` (on pull requests):
1. Lint, `astro check`, build.
2. Link check on `dist/` (for example `lychee`).
3. Lighthouse CI with budgets: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95.

Repo settings: **Settings → Pages → Source: GitHub Actions**. Protect `main` and require the CI checks.

### Phase 8: Quality, SEO, accessibility
- `<title>`, meta description, Open Graph image, and `sitemap.xml` + `robots.txt`.
- One `<h1>`, a logical heading order, and a "skip to content" link.
- Color contrast check on both `section-light` and `section-dark`.
- Keyboard walkthrough of the nav and menu.
- Replace the `contact@example.com` and `#` links with real ones, or hide them until they exist.
- Update the copyright line: "© 2026 Villanova University. All rights reserved" may not be right for a student project, so confirm the wording and licensing.

### Phase 9: Docs and cutover
1. Rewrite `README.md` with local setup, how to edit content, how to add images and video, and how deploys work.
2. Merge `astro-migration` into `main`. The first Actions run publishes the site.
3. Verify the live URL (assets, anchors, and the 404 page respect `base`).
4. Delete the old `css/`, `js/`, and root `index.html` after the visual comparison passes.
5. Optional: configure the custom domain and enforce HTTPS.

## 6. Verification Checklist (definition of done)

- [ ] `pnpm build` and `pnpm astro check` pass with zero errors.
- [ ] Side-by-side screenshots at 375 / 768 / 1280 px match the original design.
- [ ] All six nav anchors scroll and highlight correctly, and the mobile menu works by keyboard.
- [ ] No layout shift from images (explicit dimensions) and no console errors.
- [ ] Lighthouse: Perf ≥ 90, A11y ≥ 95, Best Practices ≥ 95, SEO ≥ 95 on mobile.
- [ ] `prefers-reduced-motion` disables the reveal, parallax, and counter animations.
- [ ] GitHub Actions deploys from `main` with no manual steps.
- [ ] A content edit (changing one `.mdx` file) goes live from a single push.
- [ ] The live site works under the project `base` path (no broken asset URLs).

## 7. Risks and Mitigations

| Risk | Mitigation |
|---|---|
| Wrong `base` path breaks CSS, JS, and images on Pages | Use Astro's `import.meta.env.BASE_URL` and component helpers. Test the production build with `astro preview`. |
| Large videos hit Pages limits (1 GB site, 100 MB per file, 100 GB/month soft bandwidth) | Use YouTube/Vimeo or compress the clips. Git LFS files are **not** served by Pages, so don't rely on LFS. |
| Visual regressions during the CSS split | Do the screenshot comparison per phase, and keep the original files until cutover. |
| Over-engineering a one-page site | Skip Tailwind, React, and any CMS for now. Add them only when a concrete need appears. |
| Content stays as placeholders | The draft-status build warning (Phase 4) keeps the gaps visible. |
| Team members unfamiliar with git or Markdown | The README has a short "edit a section" guide. Optionally enable the GitHub web editor workflow. |

## 8. Optional Future Enhancements

- **Multi-page growth:** `/docs`, `/team`, or a blog or devlog via the same content collections.
- **Interactive XR viewers:** React or Three.js islands (`client:visible`) for a 3D controller-input view or a data-flow explorer.
- **Technical docs:** Astro Starlight under `/docs` for the "Technical Documentation" button.
- **Analytics:** privacy-friendly (Plausible or GoatCounter).
- **Visual regression:** Playwright screenshots in CI.
- **Dependabot or Renovate** for dependency updates.
- **PR previews** via an Actions-based preview deploy.

## 9. Suggested Effort

| Phase | Estimate |
|---|---|
| 0–1 Prep and scaffold | 1–2 h |
| 2 Redesign: direction, tokens, layout | 5–8 h (design review with the team adds time) |
| 3 Componentize | 3–4 h |
| 4 Content collections | 2–3 h |
| 5 JS port | 2–3 h |
| 6 Media pipeline | 1–2 h (more once real assets exist) |
| 7 CI/CD | 1–2 h |
| 8–9 Polish and cutover | 2–3 h |
| **Total** | **~17–27 h** |

## 10. Decisions Made

| Topic | Decision |
|---|---|
| Framework | Astro + TypeScript. React is not required; free is the only hard requirement. |
| Hosting | GitHub Pages (free). Cloudflare Pages is the fallback if needed. |
| Repo | https://github.com/xrlacrosse-nova/NovaXRLacrosse (public) |
| Live URL | https://xrlacrosse-nova.github.io/NovaXRLacrosse/ (`base: '/NovaXRLacrosse'`) |
| Design | Full redesign, not a port of the current CSS |
| Videos | Self-hosted `.mp4`, supplied later |
| Branches | New `astro-migration` branch from `main`; delete `React` |
| Plans folder | Stays git-ignored (local only) |
| Team | David Sadasivam (Hardware Lead), William Macleod (Animation and Gameplay Lead) |
| Sponsors | None, so no required logos or branding |
| Hardware | Magic Leap headset and Magic Leap controller only; no Vive Trackers. Section id is `hardware`. |
| Review approvals | Left at 1 required approval in `protect-main.json`; not a concern |
| License/copyright | © Villanova University, all rights reserved |
| Content editing | README includes an edit guide; Markdown content collections after migration |
| Rulesets | `.github/rulesets/protect-main.json` and `branch-naming.json` (see §11) |

### Still open
Nothing blocking. Optional: add the repo owner to the team list if they are on the project.

## 11. Repo Governance

Rulesets live in `.github/rulesets/` and are imported in **Settings → Rules → Rulesets → New ruleset → Import a ruleset**.

- `protect-main.json`: no deletion or force pushes, linear history, pull request required (1 approval, squash only, stale approvals dismissed, conversations resolved). Admins can bypass via pull request.
- `branch-naming.json`: branches other than `main` must start with `feature/`, `fix/`, `content/`, `chore/`, or `docs/`, or be `astro-migration`.
- After the first CI run, add a **required status checks** rule for the exact check names (lint, `astro check`, build).

Other settings: Pages source set to **GitHub Actions**, `github-pages` environment limited to `main`, squash-merge only with auto-delete of merged branches, and Dependabot plus secret scanning on.

## 12. Future: Design Diagrams (not started)

Four SVG diagrams are in progress in the Unity repo at `../NovaXRLacrosse/Designs/`: `System_Design_Light.svg`, `Infrastructure_Design_Light.svg`, `Timeline_Design_Light.svg`, and `Geometry_Design_Light.svg`. **Don't add them to this repo until the team says they are final.**

### Step 1: Finish them (in the Unity repo)
- [ ] Complete the content of all four diagrams.
- [ ] Font: convert text to outlines, or accept the fallback. As `<img>`, an SVG can't load web fonts, so viewers without Barlow see Segoe UI or a plain sans-serif.
- [ ] Dark sections: export dark variants, or give the light versions a solid background that reads on `section-dark`.
- [ ] Mobile: the diagrams are 1720 px wide with dense text. Decide between simplified mobile versions and tap-to-view-full-size.

### Step 2: Add them to the site (branch `content/diagrams`)
- [ ] Optimize with SVGO and copy to `src/assets/images/diagrams/` with kebab-case names (`system-design.svg`, `infrastructure.svg`, `timeline.svg`, `geometry.svg`).
- [ ] Replace each placeholder with `kind="image"` and real `alt` text:

| Diagram | Slot |
|---|---|
| System | Integration: the "Complete system architecture" placeholder |
| Infrastructure | Hardware: the "System architecture diagram" placeholder |
| Timeline | Integration: new timing subsection (matches the "timing diagram" hint) |
| Geometry | Unity (scene setup) or Testing (shot setup) |

- [ ] Accessibility: these diagrams are too detailed for `alt` text alone. Add a short text summary of each one in the nearby prose or a collapsible "Diagram details" block.
- [ ] Optional: let `MediaBlock` link to the full-size file so phone users can zoom in.

### Step 3: Verify
- [ ] `pnpm check`, `pnpm build`, `pnpm preview`.
- [ ] Visual check at 375 / 768 / 1280 px, including dark sections.
- [ ] Lighthouse accessibility still ≥ 95.
- [ ] No merge or deploy without the user's explicit approval.
