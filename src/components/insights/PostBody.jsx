import { PortableText } from '@portabletext/react';
import { Link } from 'react-router';
import { hasImage, imageSrcSet, imageUrl } from '../../lib/sanity/image';
import styles from './PostBody.module.css';

const SAFE_HREF = /^(https?:|mailto:|tel:|\/(?!\/)|#)/i;

function PostLink({ value, children }) {
  const href = (value?.href || '').trim();
  if (!SAFE_HREF.test(href)) return <>{children}</>;

  // Links to this site stay inside the app
  if (href.startsWith('/')) {
    return <Link to={href}>{children}</Link>;
  }

  const external = /^https?:/i.test(href);
  return (
    <a href={href} {...(external && { target: '_blank', rel: 'noopener noreferrer' })}>
      {children}
      {external && <span className="visually-hidden"> (opens in a new tab)</span>}
    </a>
  );
}

function PostImage({ value }) {
  if (!hasImage(value)) return null;
  const aspect = 3 / 2;

  return (
    <figure className={styles.figure}>
      <img
        src={imageUrl(value, 1200, aspect)}
        srcSet={imageSrcSet(value, aspect, [480, 800, 1200, 1600])}
        sizes="(max-width: 760px) calc(100vw - 40px), 720px"
        width="1200"
        height="800"
        alt={value.alt || ''}
        loading="lazy"
        decoding="async"
      />
      {value.caption && <figcaption>{value.caption}</figcaption>}
    </figure>
  );
}

// Portable Text is structured data, never raw HTML, so nothing an editor
// types can inject markup or scripts into the page.
const components = {
  marks: { link: PostLink },
  types: { image: PostImage },
};

export default function PostBody({ value }) {
  if (!Array.isArray(value) || value.length === 0) return null;

  return (
    <div className={styles.body}>
      <PortableText value={value} components={components} onMissingComponent={false} />
    </div>
  );
}
