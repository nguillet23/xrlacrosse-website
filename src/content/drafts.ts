// Lists every piece of content still marked `draft`, so nothing ships with placeholder text.

import { learnings } from './learnings.ts';
import { metrics } from './metrics.ts';
import { sections } from './sections.ts';
import { team } from './team.ts';
import { testimonials } from './testimonials.ts';
import { timeline } from './timeline.ts';

export function listDrafts(): string[] {
  const drafts: string[] = [];

  for (const section of sections) {
    if (section.status === 'draft') drafts.push(`Section: ${section.title}`);
    for (const block of section.blocks) {
      if (block.type === 'text' && block.status === 'draft') {
        drafts.push(`  ${section.navLabel} text: ${block.heading ?? '(no heading)'}`);
      }
      if (block.type === 'cards') {
        for (const card of block.cards) {
          if (card.status === 'draft') drafts.push(`  ${section.navLabel} card: ${card.title}`);
        }
      }
      if (block.type === 'specs') {
        for (const spec of block.specs) {
          if (spec.status === 'draft') drafts.push(`  ${section.navLabel} spec: ${spec.label}`);
        }
      }
    }
  }

  const collections = { metrics, testimonials, team, timeline, learnings };
  for (const [name, items] of Object.entries(collections)) {
    const count = items.filter((item) => item.status === 'draft').length;
    if (count > 0) drafts.push(`${name}: ${count} draft`);
  }

  return drafts;
}

/** Logs drafts to the console. Called in development only. */
export function reportDrafts(): void {
  const drafts = listDrafts();
  if (drafts.length === 0) return;
  console.info(`[content] ${drafts.length} draft items still have placeholder text:`);
  console.info(drafts.join('\n'));
}
