import type { Metadata } from 'next';
import { SlideshowConfig } from './types';

/**
 * Public origin and basePath the deck is served under. Next's metadata file
 * conventions (opengraph-image / twitter-image) drop the configured basePath
 * from generated URLs, so social-card URLs are built here explicitly and used
 * both in metadata and in tests that guard against the basePath regression.
 */
export const SITE_ORIGIN = 'https://maxghenis.com';
export const SLIDES_BASE_PATH = '/slides';

/** Canonical public URL for a slideshow, e.g. https://maxghenis.com/slides/how-sure-are-the-pros/ */
export function slideshowCanonicalUrl(id: string): string {
  return `${SITE_ORIGIN}${SLIDES_BASE_PATH}/${id}/`;
}

/** Absolute URL of the static social-card image for a deck (public/og/<id>.png). */
export function slideshowOgImageUrl(id: string): string {
  return `${SITE_ORIGIN}${SLIDES_BASE_PATH}/og/${id}.png`;
}

/** Build the full Next.js Metadata (title, description, OG, Twitter) for a deck. */
export function buildSlideshowMetadata(config: SlideshowConfig): Metadata {
  const { id, title, description } = config;
  const url = slideshowCanonicalUrl(id);
  const ogImage = slideshowOgImageUrl(id);

  return {
    title: `${title} · Max Ghenis`,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Max Ghenis',
      type: 'article',
      images: [
        { url: ogImage, alt: title },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}
