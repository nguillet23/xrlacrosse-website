// Site-wide text: page metadata, hero, and footer.

const advisor = 'Professor Jupina';

export const site = {
  title: 'Extended Reality Lacrosse Goalie Training',
  shortTitle: 'XR Lacrosse',
  advisor,
  tagline: `A Villanova University ECE senior design project, advised by ${advisor}.`,
} as const;

export const hero = {
  id: 'home',
  /** The big headline. */
  title: site.shortTitle,
  /** The full project name, shown under the headline. */
  subtitle: site.title,
  lead: 'Goalie reaction training on the Magic Leap 2. A virtual shooter and goal appear in any room, so a goalie can take realistic shots alone, with their own stick, without being hit.',
} as const;
