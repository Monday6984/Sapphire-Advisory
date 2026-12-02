// Site photography. Each source PNG is converted at build time into a set of
// WebP widths (srcset) plus a mid-size WebP fallback, via vite-imagetools.
//
// - width/height: intrinsic size, so the browser can reserve space
// - position: object-position focal point, keeping faces in frame when cropped
//
// Note for `sizes` in components: with object-fit: cover, a 16:9 photo in a
// square or portrait frame is drawn wider than the frame (width = height × 1.78).
// `sizes` must describe that drawn width, not the frame width, or the browser
// picks a file that is too small and the photo looks soft.

// hero, help and why are licensed Pexels photographs (see PHOTO-SOURCES.md).
import heroSrcSet from './hero-adviser-window.jpg?w=640;960;1280;1672&format=webp&quality=86&as=srcset';
import heroSrc from './hero-adviser-window.jpg?w=1280&format=webp&quality=86';
import helpSrcSet from './help-colleagues-review.jpg?w=480;800;1200;1672&format=webp&quality=86&as=srcset';
import helpSrc from './help-colleagues-review.jpg?w=1200&format=webp&quality=86';
import fintechSrcSet from './fintech.png?w=480;800;1200;1672&format=webp&quality=86&as=srcset';
import fintechSrc from './fintech.png?w=800&format=webp&quality=86';
import healthcareSrcSet from './healthcare.png?w=480;800;1200;1672&format=webp&quality=86&as=srcset';
import healthcareSrc from './healthcare.png?w=800&format=webp&quality=86';
import ukSrcSet from './uk-team-city.jpg?w=480;800;1200;1672&format=webp&quality=86&as=srcset';
import ukSrc from './uk-team-city.jpg?w=800&format=webp&quality=86';
import whySrcSet from './why-adviser-clients.jpg?w=480;800;1200;1672&format=webp&quality=86&as=srcset';
import whySrc from './why-adviser-clients.jpg?w=1200&format=webp&quality=86';

// Services and Training photography (licensed Pexels photos)
import servicesHeroSrcSet from './services-consultation.jpg?w=640;960;1280;1672&format=webp&quality=86&as=srcset';
import servicesHeroSrc from './services-consultation.jpg?w=1280&format=webp&quality=86';
import complianceSrcSet from './compliance-review.jpg?w=480;800;1200;1672&format=webp&quality=86&as=srcset';
import complianceSrc from './compliance-review.jpg?w=800&format=webp&quality=86';
import cultureSrcSet from './training-presenter.jpg?w=480;800;1200;1672&format=webp&quality=86&as=srcset';
import cultureSrc from './training-presenter.jpg?w=1280&format=webp&quality=86';

// Who we help page photography
import ukSkylineSrcSet from './uk-skyline.png?w=480;800;1200;1536&format=webp&quality=86&as=srcset';
import ukSkylineSrc from './uk-skyline.png?w=800&format=webp&quality=86';

const SIZE = { width: 1672, height: 941 };

export const images = {
  hero: {
    src: heroSrc,
    srcSet: heroSrcSet,
    width: 2200,
    height: 1467,
    alt: 'Adviser at her desk by a sunlit window, holding up a document',
    position: '57% 30%',
  },
  help: {
    src: helpSrc,
    srcSet: helpSrcSet,
    width: 2200,
    height: 1238,
    alt: 'Two colleagues reviewing a document together at an office desk',
    position: '45% 0%',
  },
  fintech: {
    src: fintechSrc,
    srcSet: fintechSrcSet,
    ...SIZE,
    alt: 'Finance professional reviewing financial data and technology',
    position: '50% 35%',
  },
  healthtech: {
    src: healthcareSrc,
    srcSet: healthcareSrcSet,
    ...SIZE,
    alt: 'Healthcare professional using digital technology in a modern clinical setting',
    position: '48% 35%',
  },
  uk: {
    src: ukSrc,
    srcSet: ukSrcSet,
    width: 2200,
    height: 1469,
    alt: 'Team of colleagues walking and talking outside a city office',
    position: '45% 25%',
  },
  why: {
    src: whySrc,
    srcSet: whySrcSet,
    width: 2200,
    height: 1454,
    alt: 'Adviser talking clients through a document at a meeting table',
    position: '55% 25%',
  },
};

// About page — reuses the existing collection (same files, page-specific
// alt text and crop) until About-specific photography is supplied.
export const aboutImages = {
  hero: {
    ...images.why,
    alt: 'Adviser discussing data protection with clients at a meeting table',
    position: '55% 25%',
  },
  story: {
    ...images.help,
    alt: 'Two colleagues working through a document in a modern office',
    position: '45% 0%',
  },
};

// Services page. Situations with dedicated photography (service-*.png) use
// it; the rest borrow the closest existing photo until theirs is supplied.
// To add one: import it above and replace its entry below. A service without
// an entry simply renders without a photo.
export const servicesHeroImage = {
  src: servicesHeroSrc,
  srcSet: servicesHeroSrcSet,
  width: 2200,
  height: 1467,
  alt: 'Two colleagues talking through a problem at a laptop in a meeting room',
  position: '50% 32%',
};

export const serviceImages = {
  ongoing: { ...images.why, position: '55% 25%' },
  compliant: {
    src: complianceSrc,
    srcSet: complianceSrcSet,
    width: 2200,
    height: 1467,
    alt: 'Two colleagues working through documents and laptops together',
    position: '50% 28%',
  },
  incident: { ...images.hero, position: '57% 30%' },
  new: { ...images.fintech, position: '42% 35%' },
  partners: { ...images.uk, position: '45% 25%' },
  culture: {
    src: cultureSrc,
    srcSet: cultureSrcSet,
    width: 2200,
    height: 1469,
    alt: 'Adviser presenting to a team in a meeting room',
    position: '40% 25%',
  },
  uk: { ...images.uk, position: '35% 25%' },
};

// Sector photography, keyed by sector id (see data/sectors.js).
export const sectorImages = {
  fintech: images.fintech,
  healthtech: images.healthtech,
  uk: images.uk,
};

// Who we help page. No dedicated hero file has been supplied, so the hero
// reuses the UK team photo; the UK section uses the dedicated skyline photograph.
export const whoWeHelpImages = {
  hero: { ...images.uk, position: '45% 25%' },
  sectors: {
    fintech: { ...images.fintech, position: '45% 35%' },
    healthtech: { ...images.healthtech, position: '45% 35%' },
    uk: {
      src: ukSkylineSrc,
      srcSet: ukSkylineSrcSet,
      width: 1536,
      height: 1024,
      alt: 'Business professional viewing the London skyline',
      position: '40% 40%',
    },
  },
};

// Training page. Shares the Services training and compliance photographs.
export const trainingImages = {
  hero: {
    src: cultureSrc,
    srcSet: cultureSrcSet,
    width: 2200,
    height: 1469,
    alt: 'Trainer presenting to a small team around a meeting table',
    position: '45% 25%',
  },
  matters: {
    src: complianceSrc,
    srcSet: complianceSrcSet,
    width: 2200,
    height: 1467,
    alt: 'Two colleagues working through data protection guidance together',
    position: '50% 28%',
  },
};
