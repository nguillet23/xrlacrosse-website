// Types for every piece of site content. A missing or misspelled field fails `pnpm typecheck`.

/** `draft` = still holds placeholder text. Drafts are listed in the console during `pnpm dev`. */
export type Status = 'draft' | 'final';

/** Section background: white, or navy with light text. */
export type SectionVariant = 'light' | 'dark';

// ---------- Media ----------
// `src` is a path inside `public/`, without a leading slash (e.g. "images/team/team.jpg").

export interface ImageMedia {
  kind: 'image';
  src: string;
  /** Required: describes the image for screen readers. */
  alt: string;
  caption?: string;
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

export type Media = ImageMedia | VideoMedia;

// ---------- Section body blocks ----------
// A section's body is a list of blocks, rendered in order.

export type Block =
  /** Heading and paragraphs, with optional media beside them on wide screens. */
  | { type: 'text'; heading?: string; paragraphs: string[]; media?: Media; status: Status }
  /** Media on its own; a standalone image fills the column width. */
  | { type: 'media'; title?: string; media: Media }
  /** Several images side by side, wrapping on narrow screens. */
  | { type: 'gallery'; title?: string; images: ImageMedia[] }
  /** Pulls its entries from team.ts, with an optional line under the names. */
  | { type: 'team'; note?: string };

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
  status: Status;
}
