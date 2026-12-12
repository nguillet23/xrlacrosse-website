import type { ReactNode } from 'react';
import styles from './Hero.module.css';

interface HeroProps {
  id: string;
  title: string;
  /** Shown under the headline, before the lead. */
  subtitle: string;
  lead: string;
  /** Optional visual on the right on wide screens (the shot trajectory). */
  visual?: ReactNode;
}

export function Hero({ id, title, subtitle, lead, visual }: HeroProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <div>
          <h1 id={headingId} className={styles.title}>
            {title}
          </h1>
          <p className={styles.subtitle}>{subtitle}</p>
          <p className={styles.lead}>{lead}</p>
        </div>
        {visual && <div className={styles.visual}>{visual}</div>}
      </div>
    </section>
  );
}
