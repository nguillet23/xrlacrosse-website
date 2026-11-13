import { timeline } from '../../content/timeline.ts';
import { MediaBlock } from '../MediaBlock.tsx';
import styles from './Timeline.module.css';

/** Major project milestones on a vertical line, oldest first. */
export function Timeline() {
  return (
    <ol className={styles.timeline}>
      {timeline.map((entry, index) => (
        <li key={index} className={styles.entry}>
          <span className={styles.dot} aria-hidden="true" />
          <p className={styles.date}>{entry.date}</p>
          <h3 className={styles.title}>{entry.title}</h3>
          <p className={styles.summary}>{entry.summary}</p>
          {entry.media && (
            <div className={styles.media}>
              <MediaBlock media={entry.media} />
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
