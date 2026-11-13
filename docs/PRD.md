# PRD: LacrosseWebsite_React

## Problem

The XR Lacrosse Goalie Training senior design project (Villanova) needs a public website that shows what we built, how we built it, and what we learned. The previous site (Astro, in `LacrosseWebsite_OLD`) works, but the team found Astro hard to understand and maintain. This rebuild keeps the same content and purpose in React, which the team is more comfortable with, and adds a project timeline and a lessons-learned section.

## Users

- **Advisors and judges:** want a quick, clear picture of the project, the results, and the team.
- **The team:** wants a site they can update easily as the project progresses.
- **Visitors (recruiters, other students, family):** want to see the demo and understand the project without technical background.

## Key flows

1. Land on the hero and understand the project in one sentence.
2. Scroll (or jump through the nav) through the project sections: Unity, Hardware, Integration, Testing, Results.
3. Watch the demo videos and look at the images.
4. Follow the project timeline from start to finish.
5. Read what the team learned.
6. See who is on the team.

## Must-haves

- Single scrolling page with a sticky nav that highlights the current section.
- Sections: Home (hero), Unity, Hardware, Integration, Testing, Results, **Timeline**, **Learnings**, Team.
- Metrics block (accuracy, latency, test subjects, user rating) and testimonials, as on the old site.
- Self-hosted `.mp4` demo videos and images (existing: 3 videos, 3 images in `LacrosseWebsite_OLD/public/`).
- Content kept in data files, separate from components, so updating text never means editing JSX layout.
- Works on phones (no horizontal scroll) and is accessible (alt text on images, labels on videos, keyboard navigation, respects reduced motion).
- Deploys to GitHub Pages from a new repo, `xrlacrosse-nova/xrlacrosse-nova.github.io`, at the org's root URL: https://xrlacrosse-nova.github.io/
- Timeline shows major milestones only. Learnings are written by the team as a whole, not per person.

## Out of scope

- Multiple pages or routing (one page is enough).
- A CMS, database, login, or backend.
- The SeniorProjectManager task tracker (separate project).
- Big new interactive features (a small hero animation like the old shot trajectory is fine).
- A dark mode toggle. The site has one look in Villanova colors.
- A launch deadline. There is no fixed date, so tasks are done in order.

## Acceptance criteria

- [ ] Every section from the old site exists, plus Timeline and Learnings.
- [ ] No placeholder content is left (no `XX%`, no `[What you measured]`).
- [ ] Every image has alt text and every video has a label.
- [ ] Lighthouse scores of 90 or above for performance, accessibility, and best practices.
- [ ] The page works at 375px width with no horizontal scroll.
- [ ] Merging to `main` builds and deploys to GitHub Pages automatically.
- [x] Pages is turned off on the old site's repo (done early, 2026-11-13, because the live site was broken) (`nguillet23/SeniorLacrosseStory`, formerly https://nguillet23.github.io/SeniorLacrosseStory/).
