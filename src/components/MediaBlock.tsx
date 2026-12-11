import type { Media } from '../content/types.ts';
import { asset } from '../lib/asset.ts';
import styles from './MediaBlock.module.css';

interface MediaBlockProps {
  media: Media;
}

/** An image, video, or labeled placeholder, with an optional caption. */
export function MediaBlock({ media }: MediaBlockProps) {
  if (media.kind === 'placeholder') {
    return (
      <div className={styles.placeholder}>
        <span className={styles.placeholderLabel}>{media.label}</span>
        {media.hint && <span className={styles.placeholderHint}>{media.hint}</span>}
      </div>
    );
  }

  return (
    <figure className={styles.figure}>
      {media.kind === 'image' ? (
        <img
          className={`${styles.media} ${media.fullWidth ? styles.fullWidth : ''}`}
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
