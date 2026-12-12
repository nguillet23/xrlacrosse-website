import type { Media } from '../../content/types.ts';
import { asset } from '../../lib/asset.ts';
import styles from './MediaBlock.module.css';

interface MediaBlockProps {
  media: Media;
  /** Fill the column width, like a video, instead of keeping the image height cap. */
  fill?: boolean;
}

/** An image or video, with an optional caption. */
export function MediaBlock({ media, fill = false }: MediaBlockProps) {
  return (
    <figure className={fill ? `${styles.figure} ${styles.fill}` : styles.figure}>
      {media.kind === 'image' ? (
        <img
          className={styles.media}
          src={asset(media.src)}
          alt={media.alt}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <video
          className={styles.media}
          controls
          muted
          playsInline
          preload="metadata"
          poster={media.poster ? asset(media.poster) : undefined}
          aria-label={media.label}
        >
          <source src={asset(media.src)} type="video/mp4" />
          <a href={asset(media.src)}>Download the video: {media.label}</a>
        </video>
      )}
      {media.caption && <figcaption className={styles.caption}>{media.caption}</figcaption>}
    </figure>
  );
}
