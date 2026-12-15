import { Link, useParams } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import Seo from '../components/common/Seo';
import Section from '../components/layout/Section';
import SectionHeading from '../components/common/SectionHeading';
import CtaBand from '../components/sections/CtaBand';
import PostBody from '../components/insights/PostBody';
import PostCard from '../components/insights/PostCard';
import PostMeta from '../components/insights/PostMeta';
import PostStructuredData from '../components/insights/PostStructuredData';
import { useSanityQuery } from '../lib/sanity/useSanityQuery';
import { insightBySlugQuery } from '../lib/sanity/queries';
import { hasImage, imageSrcSet, imageUrl } from '../lib/sanity/image';
import { categoryTitle } from '../data/insightCategories';
import { SITE_NAME } from '../data/seo';
import { insightsCta, insightsStates, postPage } from '../data/insights';
import styles from './InsightPost.module.css';

const HERO_ASPECT = 16 / 9;
const SHARE_ASPECT = 1200 / 630;

function BackLink() {
  return (
    <Link to="/insights" className={styles.back}>
      <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
      {postPage.backLabel}
    </Link>
  );
}

/** Navy header band shared by every state of the page. */
function Header({ children, busy = false }) {
  return (
    <header className={styles.header} aria-busy={busy || undefined}>
      <div className={`container ${styles.headerInner}`}>
        <BackLink />
        {children}
      </div>
    </header>
  );
}

function Message({ heading, text, role, noindex, path }) {
  return (
    <>
      <Seo title={`${heading} | ${SITE_NAME}`} path={path} noindex={noindex} />
      <Header>
        <div role={role}>
          <h1 className={styles.title}>{heading}</h1>
          <p className={styles.excerpt}>{text}</p>
        </div>
      </Header>
    </>
  );
}

function Article({ post, path }) {
  const shareSource = hasImage(post.socialImage) ? post.socialImage : post.image;
  const shareImage = hasImage(shareSource) ? imageUrl(shareSource, 1200, SHARE_ASPECT) : undefined;
  const category = categoryTitle(post.category);

  return (
    <>
      <Seo
        title={post.seoTitle || `${post.title} | ${SITE_NAME}`}
        description={post.seoDescription || post.excerpt}
        path={path}
        type="article"
        image={shareImage}
        imageAlt={post.image?.alt}
        article={{ publishedTime: post.publishedAt, modifiedTime: post._updatedAt }}
        noindex={post.noIndex === true}
      />
      <PostStructuredData post={post} path={path} image={shareImage} />

      <article>
        <Header>
          {category && <p className={styles.category}>{category}</p>}
          <h1 className={styles.title}>{post.title}</h1>
          {post.excerpt && <p className={styles.excerpt}>{post.excerpt}</p>}
          <div className={styles.byline}>
            {post.author?.name && (
              <p className={styles.author}>
                By <span>{post.author.name}</span>
                {post.author.role && `, ${post.author.role}`}
              </p>
            )}
            <PostMeta post={post} showCategory={false} className={styles.meta} />
          </div>
        </Header>

        <div className={styles.page}>
          {hasImage(post.image) && (
            <div className={`container ${styles.heroWrap}`}>
              <img
                className={styles.hero}
                src={imageUrl(post.image, 1280, HERO_ASPECT)}
                srcSet={imageSrcSet(post.image, HERO_ASPECT, [640, 960, 1280, 1920])}
                sizes="(max-width: 1040px) calc(100vw - 40px), 984px"
                width="1280"
                height="720"
                alt={post.image.alt || ''}
                fetchPriority="high"
              />
            </div>
          )}

          <div className={`container ${styles.bodyWrap}`}>
            <PostBody value={post.body} />

            {post.author?.name && post.author.bio && (
              <aside className={styles.authorBox} aria-label="About the author">
                {hasImage(post.author.photo) && (
                  <img
                    className={styles.authorPhoto}
                    src={imageUrl(post.author.photo, 160, 1)}
                    width="80"
                    height="80"
                    alt=""
                    loading="lazy"
                  />
                )}
                <div>
                  <p className={styles.authorName}>{post.author.name}</p>
                  {post.author.role && <p className={styles.authorRole}>{post.author.role}</p>}
                  <p className={styles.authorBio}>{post.author.bio}</p>
                </div>
              </aside>
            )}
          </div>
        </div>
      </article>

      {post.related?.length > 0 && (
        <Section tone="white" labelledBy="related-heading" className={styles.related}>
          <SectionHeading id="related-heading">{postPage.relatedHeading}</SectionHeading>
          <div className={styles.relatedGrid}>
            {post.related.map((item) => (
              <PostCard key={item._id} post={item} />
            ))}
          </div>
        </Section>
      )}
    </>
  );
}

export default function InsightPost() {
  const { slug = '' } = useParams();
  const path = `/insights/${slug}`;
  const { status, data } = useSanityQuery(insightBySlugQuery, { slug });

  let content;
  if (status === 'loading') {
    content = (
      <>
        <title>{`Insights | ${SITE_NAME}`}</title>
        <Header busy>
          <span className="visually-hidden" role="status">
            Loading article
          </span>
          <span className={styles.skeletonTitle} aria-hidden="true" />
          <span className={styles.skeletonLine} aria-hidden="true" />
        </Header>
        <div className={styles.page}>
          <div className={`container ${styles.heroWrap}`}>
            <div className={`${styles.hero} ${styles.skeletonHero}`} aria-hidden="true" />
          </div>
        </div>
      </>
    );
  } else if (status === 'error') {
    content = <Message role="alert" heading={postPage.errorHeading} text={insightsStates.errorText} path={path} />;
  } else if (!data) {
    content = <Message heading={postPage.notFoundHeading} text={postPage.notFoundText} path={path} noindex />;
  } else {
    content = <Article post={data} path={path} />;
  }

  return (
    <>
      {content}
      <CtaBand
        id="post-cta"
        heading={insightsCta.heading}
        text={insightsCta.text}
        action={insightsCta.action}
        accent="rule"
      />
    </>
  );
}
