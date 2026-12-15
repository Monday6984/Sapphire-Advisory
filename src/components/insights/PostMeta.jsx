import { formatDate } from '../../lib/formatDate';
import { categoryTitle } from '../../data/insightCategories';
import styles from './PostMeta.module.css';

/**
 * Category, date and reading time, separated by thin dots.
 * `showCategory` is off where the category is shown elsewhere.
 */
export default function PostMeta({ post, showCategory = true, className = '' }) {
  const category = showCategory ? categoryTitle(post.category) : undefined;
  const minutes = Math.max(1, post.readingMinutes || 0);

  return (
    <p className={`${styles.meta} ${className}`.trim()}>
      <span className={styles.row}>
        {category && <span className={styles.category}>{category}</span>}
        <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
        <span>{minutes} min read</span>
      </span>
    </p>
  );
}
