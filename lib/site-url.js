// The live address of the site.
//
// Everything that needs an absolute URL (canonical links, open graph, sitemap, robots)
// falls back to this, so the deployed site is correct with no environment variables set.
// NEXT_PUBLIC_SITE_URL still wins if it is ever defined, for a custom domain later.

export const DEFAULT_SITE_URL = 'https://cti-portfolio-six.vercel.app';

export function siteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(/\/$/, '');
}

// Title, description, canonical and og:url for one page, so every route points at itself.
export function pageMetadata({ path = '/', title, description, type = 'website' }) {
  const url = `${siteUrl()}${path === '/' ? '' : path}`;
  const og = { type, url };
  if (title) og.title = title;
  if (description) og.description = description;

  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    alternates: { canonical: url },
    openGraph: og,
  };
}
