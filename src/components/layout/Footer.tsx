import styles from './Footer.module.css';

interface FooterLink {
  label: string;
  href: string;
}

interface FooterProps {
  title: string;
  tagline: string;
  /** Id of the top section for the "Back to top" link. */
  homeId: string;
  /** Link to the project's code. */
  repo: FooterLink;
}

export function Footer({ title, tagline, homeId, repo }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div>
          <p className={styles.title}>{title}</p>
          <p className={styles.tagline}>{tagline}</p>
        </div>
        <ul className={styles.links}>
          <li>
            <a href={repo.href} className={styles.link}>
              {repo.label} <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href={`#${homeId}`} className={styles.link}>
              Back to top <span aria-hidden="true">↑</span>
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
