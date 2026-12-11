// Types for every piece of site content. A missing or misspelled field fails `pnpm typecheck`.

/** `draft` = still holds placeholder text. Drafts are listed in the console during `pnpm dev`. */
export type Status = 'draft' | 'final';

/** Section background: white, light gray, or navy. */
export type SectionVariant = 'light' | 'alt' | 'dark';

// ---------- Media ----------
// `src` is a path inside `public/`, without a leading slash (e.g. "images/Team.jpeg").

export interface ImageMedia {
  kind: 'image';
  src: string;
  /** Required: describes the image for screen readers. */
  alt: string;
  caption?: string;
  /** Fill the column width, like a video, instead of keeping the height cap. */
  fullWidth?: boolean;
}

export interface VideoMedia {
  kind: 'video';
  src: string;
  /** Required: names the video for screen readers. */
  label: string;
  /** Optional still image shown before playback. */
  poster?: string;
  caption?: string;
}

/** A labeled empty box for media we don't have yet. */
export interface PlaceholderMedia {
  kind: 'placeholder';
  label: string;
  hint?: string;
}

export type Media = ImageMedia | VideoMedia | PlaceholderMedia;

// ---------- Small pieces used inside blocks ----------

export interface Card {
  title: string;
  body: string;
  status: Status;
}

export interface Link {
  label: string;
  href: string;
}

// ---------- Section body blocks ----------
// A section's body is a list of blocks, rendered in order.

export type Block =
  /** Heading and paragraphs, with optional media beside them on wide screens. */
  | { type: 'text'; heading?: string; paragraphs: string[]; media?: Media; status: Status }
  | { type: 'cards'; title?: string; cards: Card[] }
  | { type: 'media'; title?: string; media: Media }
  /** Several images side by side, wrapping on narrow screens. */
  | { type: 'gallery'; title?: string; images: ImageMedia[] }
  | { type: 'links'; title?: string; text?: string; links: Link[] }
  /** Pulls its entries from team.ts. */
  | { type: 'team' };

export interface SectionContent {
  /** Anchor id, used in the nav link (`#id`). */
  id: string;
  /** Short label shown in the nav. */
  navLabel: string;
  title: string;
  lead?: string;
  variant: SectionVariant;
  status: Status;
  blocks: Block[];
}

// ---------- Collections with their own data files ----------

export interface TeamMember {
  name: string;
  position: string;
  photo?: ImageMedia;
  status: Status;
}
