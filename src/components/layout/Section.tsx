import type { ReactNode } from 'react';
import type { SectionVariant } from '../../content/types.ts';
import { Reveal } from './Reveal.tsx';
import styles from './Section.module.css';

interface SectionProps {
  /** Anchor id; must match the nav item. */
  id: string;
  title: string;
  lead?: string;
  /** Background: white, or navy with light text. */
  variant?: SectionVariant;
  children?: ReactNode;
}

export function Section({ id, title, lead, variant = 'light', children }: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className={`${styles.section} ${styles[variant]}`}>
      <div className="container">
        <Reveal>
          <header className={styles.header}>
            <h2 id={headingId} className={styles.title}>
              {title}
            </h2>
            {lead && <p className={styles.lead}>{lead}</p>}
          </header>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
