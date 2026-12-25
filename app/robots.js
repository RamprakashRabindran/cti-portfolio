import { siteUrl } from '@/lib/site-url';

const base = siteUrl();

export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: '/admin' }],
    sitemap: `${base}/sitemap.xml`,
  };
}
