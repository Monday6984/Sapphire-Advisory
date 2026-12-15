import { Studio } from 'sanity';
import config from '../../studio/sanity.config';

/**
 * The Sanity editor at /studio, full screen, outside the site's header and
 * footer. Loaded on demand (see App.jsx), so visitors to the rest of the
 * site never download it. Sign-in is handled by Sanity.
 */
export default function StudioPage() {
  return (
    <>
      <title>Studio | Sapphire Advisory</title>
      <meta name="robots" content="noindex, nofollow" />
      <div style={{ height: '100dvh', width: '100%' }}>
        <Studio config={config} />
      </div>
    </>
  );
}
