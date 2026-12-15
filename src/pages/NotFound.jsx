import Seo from '../components/common/Seo';
import PageHeader from '../components/layout/PageHeader';
import Section from '../components/layout/Section';
import TextLink from '../components/common/TextLink';
import { SITE_NAME } from '../data/seo';
import { notFound } from '../data/insights';
import styles from './NotFound.module.css';

export default function NotFound() {
  return (
    <>
      <Seo title={`${notFound.title} | ${SITE_NAME}`} noindex />
      <PageHeader title={notFound.title} intro={notFound.intro} />
      <Section tone="paper" spacing="tight" aria-label="Where to go next">
        <ul className={styles.links}>
          {notFound.links.map(({ to, label }) => (
            <li key={to}>
              <TextLink to={to}>{label}</TextLink>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
