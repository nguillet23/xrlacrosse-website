import type { ReactNode } from 'react';
import { team } from '../../content/team.ts';
import type { Block } from '../../content/types.ts';
import { Reveal } from '../layout/Reveal.tsx';
import { MediaBlock } from './MediaBlock.tsx';
import styles from './SectionBlocks.module.css';

interface SectionBlocksProps {
  blocks: Block[];
}

/** Renders a section's body blocks in order. */
export function SectionBlocks({ blocks }: SectionBlocksProps) {
  return (
    <>
      {blocks.map((block, index) => {
        const title = 'title' in block ? block.title : undefined;
        // Text blocks with media alternate sides: right, then left, then right...
        const mediaFirst =
          hasSideMedia(block) && blocks.slice(0, index).filter(hasSideMedia).length % 2 === 1;
        return (
          <Reveal key={index} className={styles.block}>
            {title && <h3 className={styles.blockTitle}>{title}</h3>}
            {renderBlock(block, mediaFirst)}
          </Reveal>
        );
      })}
    </>
  );
}

function renderBlock(block: Block, mediaFirst: boolean): ReactNode {
  switch (block.type) {
    case 'text': {
      const classes = [
        styles.split,
        block.media && styles.hasMedia,
        mediaFirst && styles.mediaFirst,
      ]
        .filter(Boolean)
        .join(' ');
      return (
        <div className={classes}>
          <div className={styles.prose}>
            {block.heading && <h3 className={styles.heading}>{block.heading}</h3>}
            {block.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
          {block.media && <MediaBlock media={block.media} />}
        </div>
      );
    }

    case 'media':
      return <MediaBlock media={block.media} fill />;

    case 'gallery':
      return (
        <ul className={styles.gallery}>
          {block.images.map((image) => (
            <li key={image.src}>
              <MediaBlock media={image} />
            </li>
          ))}
        </ul>
      );

    case 'team':
      return (
        <>
          <ul className={styles.team}>
            {team.map((member) => (
              <li key={member.name}>
                <h3 className={styles.memberName}>{member.name}</h3>
                <p className={styles.memberRole}>{member.position}</p>
              </li>
            ))}
          </ul>
          {block.note && <p className={styles.teamNote}>{block.note}</p>}
        </>
      );
  }
}

function hasSideMedia(block: Block): boolean {
  return block.type === 'text' && block.media !== undefined;
}
