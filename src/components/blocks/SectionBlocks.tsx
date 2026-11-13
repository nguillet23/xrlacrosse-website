import type { ReactNode } from 'react';
import { metrics } from '../../content/metrics.ts';
import { team } from '../../content/team.ts';
import { testimonials } from '../../content/testimonials.ts';
import type { Block } from '../../content/types.ts';
import { asset } from '../../lib/asset.ts';
import { MediaBlock } from '../MediaBlock.tsx';
import styles from './blocks.module.css';
import { Learnings } from './Learnings.tsx';
import { Timeline } from './Timeline.tsx';

interface SectionBlocksProps {
  blocks: Block[];
}

/** Renders a section's body blocks in order. */
export function SectionBlocks({ blocks }: SectionBlocksProps) {
  return (
    <>
      {blocks.map((block, index) => {
        const body = renderBlock(block);
        if (body === null) return null;
        const title = 'title' in block ? block.title : undefined;
        return (
          <div key={index} className={styles.block}>
            {title && <h3 className={styles.blockTitle}>{title}</h3>}
            {body}
          </div>
        );
      })}
    </>
  );
}

function renderBlock(block: Block): ReactNode {
  switch (block.type) {
    case 'text':
      return (
        <div className={`${styles.split} ${block.media ? styles.hasMedia : ''}`}>
          <div className={styles.prose}>
            {block.heading && <h3>{block.heading}</h3>}
            {block.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
          {block.media && <MediaBlock media={block.media} />}
        </div>
      );

    case 'media':
      return <MediaBlock media={block.media} />;

    case 'cards':
      return (
        <ul className={styles.grid}>
          {block.cards.map((card, i) => (
            <li key={i} className={styles.card}>
              <h4 className={styles.cardTitle}>{card.title}</h4>
              <p className={styles.cardBody}>{card.body}</p>
            </li>
          ))}
        </ul>
      );

    case 'specs':
      return (
        <dl className={styles.grid}>
          {block.specs.map((spec) => (
            <div key={spec.label} className={styles.stat}>
              <dt className={styles.statLabel}>{spec.label}</dt>
              <dd className={styles.statValue}>{spec.value}</dd>
            </div>
          ))}
        </dl>
      );

    case 'metrics':
      return (
        <dl className={styles.grid}>
          {metrics.map((metric) => (
            <div key={metric.label} className={styles.stat}>
              <dt className={styles.statLabel}>{metric.label}</dt>
              <dd className={styles.statValue}>{metric.value}</dd>
              <dd className={styles.statNote}>{metric.note}</dd>
            </div>
          ))}
        </dl>
      );

    case 'testimonials':
      return (
        <div className={styles.grid}>
          {testimonials.map((item, i) => (
            <figure key={i} className={styles.quote}>
              <blockquote>
                <p className={styles.cardBody}>“{item.quote}”</p>
              </blockquote>
              <figcaption>
                {item.author}
                {item.position && `, ${item.position}`}
              </figcaption>
            </figure>
          ))}
        </div>
      );

    case 'team':
      return (
        <ul className={styles.grid}>
          {team.map((member) => (
            <li key={member.name} className={`${styles.card} ${styles.member}`}>
              <span className={styles.avatar} aria-hidden={member.photo ? undefined : true}>
                {member.photo ? (
                  <img src={asset(member.photo.src)} alt={member.photo.alt} loading="lazy" />
                ) : (
                  initials(member.name)
                )}
              </span>
              <div>
                <h3 className={styles.memberName}>{member.name}</h3>
                <p className={styles.memberRole}>{member.position}</p>
              </div>
            </li>
          ))}
        </ul>
      );

    case 'links':
      return (
        <>
          {block.text && <p>{block.text}</p>}
          <div className={styles.linkRow}>
            {block.links.map((link) => (
              <a key={link.href} className={styles.button} href={link.href}>
                {link.label} <span aria-hidden="true">→</span>
              </a>
            ))}
          </div>
        </>
      );

    case 'timeline':
      return <Timeline />;

    case 'learnings':
      return <Learnings />;
  }
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((part) => part[0] ?? '')
    .join('')
    .slice(0, 2)
    .toUpperCase();
}
