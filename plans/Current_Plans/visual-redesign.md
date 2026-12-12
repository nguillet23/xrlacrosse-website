# Plan: Visual redesign (less templated, more product launch)

## 1. Summary

Restyle the site so it stops reading as a generic AI-made university template and feels more like a hardware product page. The page structure stays the same (hero, Team, Software, Hardware, footer), and so do the Villanova colors. What changes is typography, how color is used, spacing and scale, and how media and the team are presented. Copy is only ever cut, never added.

Branch: `feature/visual-redesign` (new, from `main`).

## 2. Brief (from the user, 2026-12-12)

| Question       | Answer                                                                                   |
| -------------- | ---------------------------------------------------------------------------------------- |
| Feel           | Product launch: image-led, sleek, little text per screen                                 |
| Audience       | Recruiters and employers, lacrosse people, friends and family. Not judges or professors. |
| Page structure | Keep it as it is now, including the hero with the shot-path animation                    |
| Colors         | Strict Villanova palette, no new colors                                                  |
| Copy           | Free to cut and tighten, but **add no new text or facts**                                |
| Media          | Large but framed, inside the content width (not full-bleed)                              |
| Motion         | One moment only: the hero shot-path animation                                            |
| Fonts          | Claude may change them                                                                   |

## 3. What makes it look templated today

- An uppercase, letter-spaced eyebrow label above the hero title ("Villanova University senior design").
- A short blue rule under every section heading.
- Cards with a blue top border, used for team members.
- Sections alternating white and light gray.
- Every heading in uppercase.
- Blue border lines on the hero, nav dropdown and footer.
- The same soft shadow under every image.
- Circle avatars with a blue ring, showing initials.
- Section titles barely larger than body headings, so there is no strong scale contrast.

## 4. Design tokens

### Color (Villanova only; roles change)

| Role                                               | Token               | Hex       |
| -------------------------------------------------- | ------------------- | --------- |
| Hero, footer background                            | `--nova-navy-deep`  | `#020930` |
| Software section background, nav                   | `--nova-navy`       | `#00205b` |
| Team and Hardware background                       | `--white`           | `#ffffff` |
| Photo frames, quiet surfaces                       | `--nova-gray-light` | `#f0f0f0` |
| Captions on white                                  | `--nova-gray`       | `#636363` |
| The ball, the shot path, focus ring, links on navy | `--nova-blue`       | `#3db7e4` |

Rule: light blue means _the ball_. It is no longer used for decoration (heading rules, card borders, section borders). Its 2.3:1 contrast on white still keeps it off light-background text.

Section rhythm: navy-deep hero, white Team, navy Software, white Hardware, navy-deep footer. That is two light and two dark areas, which avoids the generic dark page with one neon accent.

### Type

Proposed: **Archivo** (variable, with width and weight axes), one family for everything. Self-hosted through Fontsource like the current fonts. Check the exact package name and its width-axis import before installing.

| Use                               | Setting                                                                                                               |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Hero title                        | Archivo, condensed width (~62–75), weight 800–900, very large (`clamp` up to ~6–7rem), tight leading (~0.95)          |
| Section titles ("The team", etc.) | Same condensed heavy cut, ~2–3 times the current size                                                                 |
| Block headings                    | Condensed, weight 700, normal size steps                                                                              |
| Body                              | Archivo, normal width (100), weight 400, `--text-base` to `--text-lg`, line-height ~1.6, under 70 characters per line |
| Captions                          | Body width, `--text-sm`, gray                                                                                         |

- Sentence case everywhere. Remove `text-transform: uppercase` from headings, nav, footer and links.
- No all-caps labels and no letter-spaced eyebrows.
- If Archivo doesn't work in practice, the fallback is keeping Barlow Condensed for headings with a less common body face than Montserrat.

Why not Barlow Condensed and Montserrat: they were picked as free look-alikes of Villanova's paid DIN and Gotham. Montserrat is one of the most common free web fonts, and the two-font mix is part of the template look. One family with strong width contrast reads more like a product page.

### Shape and depth

- Remove `--shadow` from images. Media sits flat, with a small radius (`--radius-sm` or `--radius`) used consistently.
- No cards. Group things with spacing and type, not boxes.

## 5. Layout by component

```
┌──────────────────────────────────────────────┐
│ XR Lacrosse                Team Software Hw  │ nav: navy, sentence case
├──────────────────────────────────────────────┤
│                                              │
│ Extended Reality             ╭ ─ ─ ─ ─●      │ hero: navy-deep
│ Lacrosse Goalie            ╱     ┌───┐       │ huge condensed title,
│ Training                 ╱       │   │       │ lead below, shot path
│ Goalie reaction training on…                 │ right (only animation)
├──────────────────────────────────────────────┤
│ The team                Advised by …         │ white: big title left,
│ ┌──────────────────────────────────────────┐ │ lead aligned right
│ │              team photo                  │ │ on wide screens
│ └──────────────────────────────────────────┘ │
│ David Sadasivam  William Macleod  Nicholas … │ names large, roles gray,
│ Hardware Lead    Animation Lead   Software … │ no cards or avatars
│ ┌────────────── final demo video ──────────┐ │
├──────────────────── navy ────────────────────┤
│ The software            A standalone Unity…  │
│ Built in Unity…   ┌─────────────┐            │ text + headset view
│ paragraph         │ headset     │            │
│                   └─────────────┘            │
│ ┌──────── project overview diagram ────────┐ │ light frame on navy
│ ┌──── heatmap ────┐ ┌─── shot trails ──────┐ │ gallery
├──────────────────── white ───────────────────┤
│ The hardware            The Magic Leap 2 …   │
│ ┌─────────┐ Headset, compute pack…           │ media side alternates
│ │ glasses │ paragraphs                       │ (image left here,
│ └─────────┘                                  │ right below)
│ A tool-free stick mount   ┌─────────┐        │
│ paragraphs                │ mount   │        │
├──────────────────── navy-deep ───────────────┤
│ Extended Reality Lacrosse…      Back to top  │ footer
└──────────────────────────────────────────────┘
```

- Everything is left-aligned. Nothing is centered except media inside its frame.
- **Section header:** a two-column header on wide screens, with the huge title on the left and the lead on the right, aligned to the title's baseline. It stacks on phones.
- **Hero:** remove the eyebrow. Give the title more room and make it larger. Keep the Trajectory SVG and restyle its strokes for the new weight. Remove the hero's bottom border.
- **Team:** the photo is framed at full content width. Members sit in a three-column row of names (condensed, large) with roles in gray beneath. No cards, avatars or initials. The demo video follows.
- **Software (navy):** the `text` block's media sits beside the text. The project overview diagram is a light slide, so it gets a thin light frame or padding so it doesn't look pasted on. The gallery stays two-up.
- **Hardware (white):** the two `text` blocks alternate media side (image left, then right) so the section doesn't repeat one layout.
- **Nav:** sentence-case links, no uppercase. Show the active link with weight or color instead of a blue underline bar. Remove the dropdown's blue border.
- **Footer:** remove the blue top border and the uppercase title. "Back to top" stays, in sentence case.
- **Spacing:** more vertical space between sections (~`--space-24` to ~8–10rem on desktop), and less between a heading and its content, so groups read as units.

## 6. Motion

- Keep only the hero shot-path animation (draw, ball pop, net give). It already respects `prefers-reduced-motion`.
- No scroll reveals, no hover lifts on media, and no new transitions beyond the existing nav menu toggle and link color.

## 7. Copy changes (cuts only)

All copy stays in `src/content/`. Planned cuts, to be listed exactly in the PR:

- Remove the hero eyebrow "Villanova University senior design". It's already in the footer tagline. If the field becomes unused, remove `eyebrow` from `site.ts`, `Hero.tsx` and `App.tsx`.
- Shorten captions that repeat the nearby heading or alt text. For example, "The Magic Leap 2 headset and controller" sits under the heading "Headset, compute pack and controller", so it can be dropped or trimmed.
- Optionally tighten long paragraphs by removing clauses, without rewording claims or adding facts. Show every change to the user before committing.

No new sentences, numbers or claims.

## 8. Files to change

| File                                          | Change                                                                                                                                      |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `package.json` (via `pnpm add`/`pnpm remove`) | Add the Archivo Fontsource package, remove Barlow Condensed and Montserrat                                                                  |
| `src/main.tsx`                                | Swap the font imports                                                                                                                       |
| `src/styles/tokens.css`                       | New font tokens, larger type scale (display sizes), section-spacing tokens, remove or stop using `--shadow`, add a `--bg-section-dark` role |
| `src/styles/global.css`                       | Remove uppercase headings, set heading widths and weights                                                                                   |
| `src/content/types.ts`                        | `SectionVariant` becomes `'light' \| 'dark'` (or similar) instead of `'light' \| 'alt'`                                                     |
| `src/content/sections.ts`                     | Software `variant: 'dark'`, caption cuts                                                                                                    |
| `src/content/site.ts`                         | Remove the eyebrow                                                                                                                          |
| `src/components/layout/Hero.*`                | Remove the eyebrow, new title scale, no bottom border                                                                                       |
| `src/components/layout/Section.*`             | Two-column header, remove the heading rule, add a dark variant with local color variables                                                   |
| `src/components/blocks/SectionBlocks.*`       | Team as a plain row, alternate media side for consecutive text blocks                                                                       |
| `src/components/blocks/MediaBlock.module.css` | No shadow, consistent radius, frame for light images on dark                                                                                |
| `src/components/layout/Navbar.module.css`     | Sentence case, new active state, no blue border                                                                                             |
| `src/components/layout/Footer.*`              | No blue border, sentence case                                                                                                               |
| `src/components/layout/Trajectory.module.css` | Stroke tuning if needed                                                                                                                     |

## 9. Docs to update

- `CLAUDE.md`: the fonts line under Conventions (Barlow and Montserrat become Archivo).
- `docs/ARCHITECTURE.md`: the font paragraph and any color-role notes.
- `docs/DECISIONS.md`: one line for the font change and one for the color-role change, each with its reason.
- `docs/PROGRESS.md`: a session entry.

## 10. Verification

1. `pnpm typecheck`, `pnpm lint`, `pnpm format:check`, `pnpm check:assets`, `pnpm build`.
2. Screenshots (Playwright) at 1440, 1024, 768 and 390 px wide, before and after, to review with the user.
3. Keyboard pass: skip link, nav, menu toggle, video controls, visible focus on navy and white.
4. Contrast check on the new dark Software section (body text, captions, links).
5. Reduced-motion check: the hero shows the finished shot.
6. Lighthouse with the budgets in `lighthouserc.json` (font change must not hurt performance).

## 11. Open questions

1. Approve the plan as a whole, especially the dark Software section and removing the cards.
2. Approve Archivo, or ask for alternatives side by side.
3. Approve the `feature/visual-redesign` branch name.
4. Should the hero title stay "Extended Reality Lacrosse Goalie Training" in full, or use the shorter "XR Lacrosse" (already in `site.ts`) as the big headline, with the full name in the lead? This only reuses existing text.
