import Link from 'next/link';
import { formatDate } from '@/lib/format';

export default function PostRow({ post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group grid gap-3 border-b border-ink/[0.08] py-7 transition-colors duration-300 hover:bg-accent/[0.035] sm:grid-cols-[120px_minmax(0,1fr)_24px] sm:items-baseline sm:gap-8"
    >
      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
        {formatDate(post.date)}
      </span>

      <div>
        <div className="flex flex-wrap items-center gap-3">
          {post.category ? (
            <span className="border border-ink/15 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/50">
              {post.category}
            </span>
          ) : null}
          <h3 className="text-[19px] font-medium leading-snug tracking-[-0.02em] transition-colors duration-300 group-hover:text-accent sm:text-[22px]">
            {post.title}
          </h3>
        </div>
        <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-muted">{post.summary}</p>
      </div>

      <span aria-hidden className="hidden text-[15px] text-ink/20 transition duration-300 group-hover:translate-x-1 group-hover:text-accent sm:block">
        →
      </span>
    </Link>
  );
}
