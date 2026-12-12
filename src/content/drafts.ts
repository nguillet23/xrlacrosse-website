// Lists every piece of content still marked `draft`, so nothing ships with placeholder text.

import { sections } from './sections.ts';
import { team } from './team.ts';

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
    }
  }

  const teamDrafts = team.filter((member) => member.status === 'draft').length;
  if (teamDrafts > 0) drafts.push(`team: ${teamDrafts} draft`);

  return drafts;
}

/** Logs drafts to the console. Called in development only. */
export function reportDrafts(): void {
  const drafts = listDrafts();
  if (drafts.length === 0) return;
  console.info(`[content] ${drafts.length} draft items still have placeholder text:`);
  console.info(drafts.join('\n'));
}
