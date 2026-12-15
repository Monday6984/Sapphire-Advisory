import { SITE_NAME } from '../../data/seo';
import { absoluteUrl } from '../../lib/site';

/** BlogPosting and BreadcrumbList JSON-LD for one post. */
export default function PostStructuredData({ post, path, image }) {
  const url = absoluteUrl(path);
  const home = absoluteUrl('/');
  const listing = absoluteUrl('/insights');
  if (!url) return null;

  const publisher = { '@type': 'Organization', '@id': `${home}#organization`, name: SITE_NAME };

  const graph = [
    {
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      mainEntityOfPage: url,
      headline: post.title,
      description: post.seoDescription || post.excerpt,
      datePublished: post.publishedAt,
      dateModified: post._updatedAt || post.publishedAt,
      inLanguage: 'en-GB',
      ...(image && { image: [image] }),
      author: post.author?.name ? { '@type': 'Person', name: post.author.name } : publisher,
      publisher,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: home },
        { '@type': 'ListItem', position: 2, name: 'Insights', item: listing },
        { '@type': 'ListItem', position: 3, name: post.title, item: url },
      ],
    },
  ];

  return (
    <script
      type="application/ld+json"
      // Escaping "<" stops editor text from closing the script tag
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c'),
      }}
    />
  );
}
