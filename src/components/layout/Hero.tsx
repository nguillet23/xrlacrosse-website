import type { ReactNode } from 'react';
import styles from './Hero.module.css';

interface HeroProps {
  id: string;
  title: string;
  /** Shown under the headline, before the lead. */
  subtitle: string;
  lead: string;
  /** Optional button under the lead, such as a link to the code. */
  action?: { label: string; href: string };
  /** Optional visual on the right on wide screens (the shot trajectory). */
  visual?: ReactNode;
}

export function Hero({ id, title, subtitle, lead, action, visual }: HeroProps) {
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
          {action && (
            <a href={action.href} className={styles.action}>
              {action.label} <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
        {visual && <div className={styles.visual}>{visual}</div>}
      </div>
    </section>
  );
}
