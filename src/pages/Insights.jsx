import Seo from '../components/common/Seo';
import PageHeader from '../components/layout/PageHeader';
import Section from '../components/layout/Section';
import CtaBand from '../components/sections/CtaBand';
import PostCard, { PostCardSkeleton } from '../components/insights/PostCard';
import PostStateMessage from '../components/insights/PostStateMessage';
import { useSanityQuery } from '../lib/sanity/useSanityQuery';
import { insightsListQuery } from '../lib/sanity/queries';
import { seo } from '../data/seo';
import { insightsCta, insightsHero, insightsStates } from '../data/insights';
import styles from './Insights.module.css';

function PostList({ status, posts }) {
  if (status === 'loading') {
    return (
      <div aria-busy="true">
        <span className="visually-hidden" role="status">
          Loading articles
        </span>
        <PostCardSkeleton lead />
        <div className={styles.grid}>
          <PostCardSkeleton />
          <PostCardSkeleton />
          <PostCardSkeleton />
        </div>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <PostStateMessage
        role="alert"
        heading={insightsStates.errorHeading}
        text={insightsStates.errorText}
        link={insightsStates.contactLink}
      />
    );
  }

  if (!posts?.length) {
    return (
      <PostStateMessage
        heading={insightsStates.emptyHeading}
        text={insightsStates.emptyText}
        link={insightsStates.contactLink}
      />
    );
  }

  const [lead, ...rest] = posts;

  return (
    <>
      <h2 className="visually-hidden">All articles</h2>
      <PostCard post={lead} lead />
      {rest.length > 0 && (
        <div className={styles.grid}>
          {rest.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
      )}
    </>
  );
}

export default function Insights() {
  const { status, data } = useSanityQuery(insightsListQuery);

  return (
    <>
      <Seo {...seo.insights} />

      <PageHeader title={insightsHero.title} intro={insightsHero.intro} />

      <Section tone="paper">
        <PostList status={status} posts={data} />
      </Section>

      <CtaBand
        id="insights-cta"
        heading={insightsCta.heading}
        text={insightsCta.text}
        action={insightsCta.action}
        accent="rule"
      />
    </>
  );
}
