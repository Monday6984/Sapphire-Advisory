import { Link } from 'react-router';
import { hasImage, imageSrcSet, imageUrl } from '../../lib/sanity/image';
import PostMeta from './PostMeta';
import styles from './PostCard.module.css';

const ASPECT = 3 / 2;

/**
 * Post teaser: photograph, meta, title and summary. The whole card is one
 * link (the title), stretched over the card so the image is clickable too.
 * `lead` gives the newest post a wider, side-by-side layout.
 */
export default function PostCard({ post, lead = false, headingLevel: Heading = 'h3' }) {
  const href = `/insights/${post.slug}`;

  return (
    <article className={`${styles.card} ${lead ? styles.lead : ''}`.trim()}>
      <div className={styles.media}>
        {hasImage(post.image) ? (
          <img
            className={styles.photo}
            src={imageUrl(post.image, 800, ASPECT)}
            srcSet={imageSrcSet(post.image, ASPECT, [480, 800, 1200])}
            sizes={
              lead
                ? '(max-width: 820px) calc(100vw - 40px), 640px'
                : '(max-width: 640px) calc(100vw - 40px), (max-width: 980px) 45vw, 360px'
            }
            width="1200"
            height="800"
            alt={post.image.alt || ''}
            loading={lead ? 'eager' : 'lazy'}
            decoding="async"
          />
        ) : (
          <span className={styles.placeholder} aria-hidden="true" />
        )}
      </div>

      <div className={styles.content}>
        <PostMeta post={post} />
        <Heading className={styles.title}>
          <Link to={href} className={styles.link}>
            {post.title}
          </Link>
        </Heading>
        {post.excerpt && <p className={styles.excerpt}>{post.excerpt}</p>}
      </div>
    </article>
  );
}

/** Grey stand-in with the card's shape, shown while posts load. */
export function PostCardSkeleton({ lead = false }) {
  return (
    <div className={`${styles.card} ${styles.skeleton} ${lead ? styles.lead : ''}`.trim()} aria-hidden="true">
      <div className={styles.media} />
      <div className={styles.content}>
        <span className={styles.bar} style={{ width: '40%' }} />
        <span className={styles.bar} style={{ width: '90%', height: 22 }} />
        <span className={styles.bar} style={{ width: '70%', height: 22 }} />
        <span className={styles.bar} style={{ width: '100%' }} />
      </div>
    </div>
  );
}
