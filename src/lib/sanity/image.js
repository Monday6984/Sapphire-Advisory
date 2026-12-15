import { createImageUrlBuilder } from '@sanity/image-url';
import { sanityConfig } from './config';

const builder = createImageUrlBuilder({
  projectId: sanityConfig.projectId,
  dataset: sanityConfig.dataset,
  ...(sanityConfig.mockHost && { baseUrl: sanityConfig.mockHost }),
});

export const hasImage = (image) => Boolean(image?.asset?._ref);

/**
 * URL for a Sanity image at `width` px, cropped to `aspect` (width / height)
 * around the editor's hotspot. Sanity serves WebP or AVIF where supported.
 */
export function imageUrl(image, width, aspect) {
  return builder
    .image(image)
    .width(width)
    .height(Math.round(width / aspect))
    .fit('crop')
    .auto('format')
    .quality(80)
    .url();
}

/** srcset across common widths, so browsers only download what they need. */
export function imageSrcSet(image, aspect, widths = [480, 800, 1200, 1600]) {
  return widths.map((w) => `${imageUrl(image, w, aspect)} ${w}w`).join(', ');
}
