import styles from './Trajectory.module.css';

/**
 * The hero's signature graphic: one shot, drawn once on load, ending in the
 * top corner of the goal. With reduced motion it shows the finished shot.
 */
export function Trajectory() {
  return (
    <svg
      className={styles.svg}
      viewBox="0 0 640 560"
      role="img"
      aria-label="A shot arcing into the top corner of a lacrosse goal"
    >
      <defs>
        <pattern id="hero-net" width="14" height="14" patternUnits="userSpaceOnUse">
          <path d="M14 0H0V14" fill="none" stroke="currentColor" strokeWidth="1" />
        </pattern>
      </defs>

      {/* Ground line */}
      <path className={styles.ground} d="M0 520H640" />

      <g className={styles.goal}>
        <rect
          className={styles.net}
          x="270"
          y="130"
          width="350"
          height="390"
          fill="url(#hero-net)"
        />
        <path className={styles.frame} d="M270 520V130H620V520" />
      </g>

      <path className={styles.shot} pathLength={1} d="M24 512C180 492 280 70 572 180" />
      <circle className={styles.ball} cx="572" cy="180" r="13" />
    </svg>
  );
}
