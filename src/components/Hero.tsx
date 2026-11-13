import type { ReactNode } from 'react';
import styles from './Hero.module.css';

interface HeroProps {
  id: string;
  eyebrow: string;
  title: string;
  lead: string;
  /** Optional visual on the right on wide screens (task 12: shot trajectory). */
  visual?: ReactNode;
}

export function Hero({ id, eyebrow, title, lead, visual }: HeroProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <div>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1 id={headingId} className={styles.title}>
            {title}
          </h1>
          <p className={styles.lead}>{lead}</p>
        </div>
        {visual && <div className={styles.visual}>{visual}</div>}
      </div>
    </section>
  );
}
