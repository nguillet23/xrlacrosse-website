// Site-wide text and the page's section list (drives the nav and section order).
// Task 7 adds the full content types (sections, metrics, team, timeline, learnings).

export interface NavItem {
  /** Matches the section's `id`, used as the `#anchor`. */
  id: string;
  /** Short label shown in the nav. */
  label: string;
}

export const site = {
  title: 'XR Lacrosse Goalie Training',
  shortTitle: 'XR Lacrosse',
  eyebrow: 'Villanova senior design',
  tagline: 'A Villanova University senior design project.',
} as const;

export const navItems: readonly NavItem[] = [
  { id: 'unity', label: 'Unity' },
  { id: 'hardware', label: 'Hardware' },
  { id: 'integration', label: 'Integration' },
  { id: 'testing', label: 'Testing' },
  { id: 'results', label: 'Results' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'learnings', label: 'Learnings' },
  { id: 'team', label: 'Team' },
];
