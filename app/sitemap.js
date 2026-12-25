import { getPosts, getProjectSlugs } from '@/lib/content';

const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';

export default function sitemap() {
  const pages = ['', '/projects', '/skills', '/blog', '/travel'].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));

  const projects = getProjectSlugs().map((slug) => ({
    url: `${base}/projects/${slug}`,
    lastModified: new Date(),
  }));

  const posts = getPosts().map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: post.date ? new Date(`${post.date}T00:00:00Z`) : new Date(),
  }));

  return [...pages, ...projects, ...posts];
}
