import Link from 'next/link';
import { notFound } from 'next/navigation';
import ShareRow from '@/components/ShareRow';
import SplitWords from '@/components/SplitWords';
import { formatDate, getPost, getPosts, getSite } from '@/lib/content';
import { siteUrl, pageMetadata } from '@/lib/site-url';

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    path: `/blog/${slug}`,
    title: post.title,
    description: post.summary,
    type: 'article',
  });
}

const DETAIL_ROWS = [
  { key: 'mitre_attack', label: 'MITRE ATT&CK' },
  { key: 'affected_versions', label: 'Affected versions' },
  { key: 'fixed_versions', label: 'Fixed versions' },
  { key: 'iocs', label: 'Indicators of compromise' },
];

function linesOf(field) {
  if (!field || typeof field !== 'object') return [];
  return String(field.content || '')
    .split('\n')
    .map((line) => line.trim().replace(/^[-*]\s+/, ''))
    .filter(Boolean);
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const site = getSite();
  const base = siteUrl();
  const postUrl = `${base}/blog/${slug}`;
  const byline = post.byline || `By ${site.name}, ${site.role}`;

  const advisory = post.category === 'VIA' || post.category === 'TIA';
  const rows = advisory
    ? DETAIL_ROWS.map((row) => {
        const field = post[row.key];
        const applicable = Boolean(field && typeof field === 'object' && field.applicable !== false);
        return { ...row, applicable, lines: applicable ? linesOf(field) : [] };
      })
    : [];
  const applicableCount = rows.filter((row) => row.applicable).length;
  const showDetail = advisory && applicableCount > 0;
  const showSummary = advisory && Boolean(post.what || post.why);

  return (
    <article className="mx-auto max-w-3xl pt-12">
      <Link href="/blog" className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent">
        ← newsletter
      </Link>

      <header className="mt-10">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
          {post.category ? (
            <span className="border border-accent/40 bg-accent/[0.06] px-1.5 py-0.5 text-accent">{post.category}</span>
          ) : null}
          <span>{formatDate(post.date)}</span>
          <span aria-hidden className="h-px w-5 bg-ink/15" />
          <span>{post.readingTime} min read</span>
          {post.placeholder ? (
            <span className="border border-ink/15 px-1.5 py-0.5 text-[9px] text-ink/40">Placeholder</span>
          ) : null}
        </div>

        <h1 className="mt-6 text-[clamp(2rem,4.4vw,3.1rem)] font-medium leading-[1.06] tracking-[-0.04em]">
          <SplitWords text={post.title} stagger={0.03} />
        </h1>

        <p className="mt-5 text-[14px] text-ink">
          <span className="font-medium">{byline}</span>
        </p>

        <p className="mt-4 text-[16px] leading-relaxed text-muted">{post.summary}</p>

        <ShareRow url={postUrl} title={post.title} instagram={site.instagram} />
      </header>

      <div className="mt-12 border-t border-ink/[0.08] pt-10">
        <div
          className="prose prose-neutral max-w-none prose-headings:font-medium prose-headings:tracking-[-0.02em] prose-headings:text-ink prose-p:text-[15px] prose-p:leading-[1.75] prose-p:text-ink/70 prose-li:text-[15px] prose-li:text-ink/70 prose-strong:text-ink prose-a:text-accent prose-a:no-underline hover:prose-a:underline prose-code:text-accent prose-code:before:content-none prose-code:after:content-none prose-pre:bg-ink prose-pre:text-white prose-hr:border-ink/10 prose-blockquote:border-l-accent prose-blockquote:text-ink/60"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />
      </div>

      {showDetail ? (
        <section className="mt-14 border-t border-ink/[0.08] pt-10">
          <div className="flex items-baseline justify-between gap-4">
            <p className="label">
              <span className="text-accent">.</span>advisory detail
            </p>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              {applicableCount} of {rows.length} applicable
            </span>
          </div>

          <dl className="mt-6 border-t border-ink/[0.08]">
            {rows.map((row) => (
              <div
                key={row.key}
                className="grid gap-2 border-b border-ink/[0.08] py-5 sm:grid-cols-[200px_minmax(0,1fr)] sm:items-baseline sm:gap-8"
              >
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">{row.label}</dt>
                <dd>
                  {row.applicable && row.lines.length > 0 ? (
                    <ul className="space-y-1 text-[14px] leading-relaxed text-ink/75">
                      {row.lines.map((line) => (
                        <li key={line} className="flex gap-2">
                          <span aria-hidden className="mt-[9px] h-px w-3 shrink-0 bg-accent/60" />
                          <span className="min-w-0 break-words">{line}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-[13px] text-muted">Not applicable.</p>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      {showSummary ? (
        <section className="mt-14 border-t border-ink/[0.08] pt-10">
          <div className="grid gap-8 sm:grid-cols-2 sm:gap-12">
            <div>
              <p className="label">
                <span className="text-accent">.</span>what?
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-ink/75">{post.what}</p>
            </div>
            <div className="sm:border-l sm:border-ink/[0.08] sm:pl-12">
              <p className="label">
                <span className="text-accent">.</span>why?
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-ink/75">{post.why}</p>
            </div>
          </div>
        </section>
      ) : null}

      <ShareRow url={postUrl} title={post.title} instagram={site.instagram} />

      <footer className="mt-12 flex items-center justify-between border-t border-ink/[0.08] pt-8 text-[13px]">
        <Link href="/blog" className="text-muted transition-colors hover:text-accent">
          ← Newsletter
        </Link>
        <Link href="/projects" className="text-muted transition-colors hover:text-accent">
          Projects →
        </Link>
      </footer>
    </article>
  );
}
