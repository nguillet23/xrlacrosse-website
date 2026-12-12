import styles from './Footer.module.css';

interface FooterProps {
  title: string;
  tagline: string;
  /** Id of the top section for the "Back to top" link. */
  homeId: string;
}

export function Footer({ title, tagline, homeId }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div>
          <p className={styles.title}>{title}</p>
          <p className={styles.tagline}>{tagline}</p>
        </div>
        <a href={`#${homeId}`} className={styles.top}>
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
