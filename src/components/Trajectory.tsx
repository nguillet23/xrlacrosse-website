import styles from './Trajectory.module.css';

/**
 * The hero's signature graphic: one shot, drawn once on load, ending in the
 * top corner of the goal. With reduced motion it shows the finished shot.
 */
export function Trajectory() {
  return (
    <svg
      className={styles.svg}
      viewBox="0 0 640 420"
      role="img"
      aria-label="A shot arcing into the top corner of a lacrosse goal"
    >
      <defs>
        <pattern id="hero-net" width="14" height="14" patternUnits="userSpaceOnUse">
          <path d="M14 0H0V14" fill="none" stroke="currentColor" strokeWidth="1" />
        </pattern>
      </defs>

      {/* Ground line */}
      <path className={styles.ground} d="M0 380H640" />

      <g className={styles.goal}>
        <rect
          className={styles.net}
          x="400"
          y="130"
          width="200"
          height="250"
          fill="url(#hero-net)"
        />
        <path className={styles.frame} d="M400 380V130H600V380" />
      </g>

      <path className={styles.shot} pathLength={1} d="M24 372C170 352 300 120 556 182" />
      <circle className={styles.ball} cx="556" cy="182" r="11" />
    </svg>
  );
}
