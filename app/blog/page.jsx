import PostList from '@/components/PostList';
import SplitWords from '@/components/SplitWords';
import { getPosts } from '@/lib/content';
import { pageMetadata } from '@/lib/site-url';

export const metadata = pageMetadata({
  path: '/blog',
  title: 'Newsletter',
  description:
    'Vulnerability advisories (VIA), threat and actor advisories (TIA) and vulnerability assessments, written for enterprise clients.',
});

export default function NewsletterPage() {
  const posts = getPosts();
  const items = posts.map((post) => ({
    slug: post.slug,
    title: post.title,
    date: post.date,
    category: post.category,
    summary: post.summary,
    placeholder: post.placeholder,
    readingTime: post.readingTime,
  }));

  return (
    <div className="pt-14 sm:pt-16">
      <header className="max-w-3xl">
        <p className="label">
          <span className="text-accent">.</span>newsletter
        </p>
        <h1 className="mt-6 text-[clamp(2.2rem,5vw,3.6rem)] font-medium leading-[1.03] tracking-[-0.04em]">
          <SplitWords text="Advisories, and the thinking behind them." stagger={0.02} />
        </h1>
        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted">
          Vulnerability advisories (VIA), threat and actor advisories (TIA), and vulnerability assessments of a client
          estate. Filter by type below. Samples are labelled, because finding out later is worse.
        </p>
      </header>

      <div className="mt-12">
        <PostList posts={items} />
      </div>
    </div>
  );
}
