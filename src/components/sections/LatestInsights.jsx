import Section from '../layout/Section';
import SectionHeading from '../common/SectionHeading';
import TextLink from '../common/TextLink';
import PostCard from '../insights/PostCard';
import { useSanityQuery } from '../../lib/sanity/useSanityQuery';
import { latestInsightsQuery } from '../../lib/sanity/queries';
import styles from './LatestInsights.module.css';

/**
 * The three newest posts. Renders nothing until at least one post is
 * published (and nothing while loading or if Sanity can't be reached),
 * so the home page never shows an empty or broken section.
 */
export default function LatestInsights({ heading, linkLabel, tone = 'white' }) {
  const { status, data } = useSanityQuery(latestInsightsQuery);
  if (status !== 'success' || !data?.length) return null;

  return (
    <Section tone={tone} labelledBy="latest-insights-heading" className={styles.section}>
      <div className={styles.head}>
        <SectionHeading id="latest-insights-heading">{heading}</SectionHeading>
        <TextLink to="/insights">{linkLabel}</TextLink>
      </div>

      <div className={styles.grid}>
        {data.map((post) => (
          <PostCard key={post._id} post={post} />
        ))}
      </div>
    </Section>
  );
}
