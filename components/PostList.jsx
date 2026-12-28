'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import PostRow from '@/components/PostRow';

const TYPES = ['All', 'VIA', 'TIA', 'Vulnerability Assessment'];
const PAGE_SIZE = 10;

export default function PostList({ posts }) {
  const [active, setActive] = useState('All');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const reduce = useReducedMotion();

  const counts = useMemo(() => {
    const map = { All: posts.length };
    for (const type of TYPES.slice(1)) {
      map[type] = posts.filter((post) => post.category === type).length;
    }
    return map;
  }, [posts]);

  // Type first, then the search words, each of which has to appear in the title.
  const filtered = useMemo(() => {
    const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return posts.filter((post) => {
      if (active !== 'All' && post.category !== active) return false;
      if (!words.length) return true;
      const title = String(post.title || '').toLowerCase();
      return words.every((word) => title.includes(word));
    });
  }, [posts, active, query]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const start = (current - 1) * PAGE_SIZE;
  const visible = filtered.slice(start, start + PAGE_SIZE);

  function chooseType(type) {
    setActive(type);
    setPage(1);
  }

  function changeQuery(value) {
    setQuery(value);
    setPage(1);
  }

  return (
    <div>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by type">
          {TYPES.map((type) => {
            const isActive = type === active;
            return (
              <button
                key={type}
                type="button"
                onClick={() => chooseType(type)}
                aria-pressed={isActive}
                className={`inline-flex items-baseline gap-2 border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors duration-200 ${
                  isActive
                    ? 'border-ink bg-ink text-white'
                    : 'border-ink/15 text-muted hover:border-ink/40 hover:text-ink'
                }`}
              >
                {type}
                <span className={isActive ? 'text-white/50' : 'text-ink/30'}>{counts[type] ?? 0}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-[250px]">
          <label htmlFor="post-search" className="sr-only">
            Search titles
          </label>
          <input
            id="post-search"
            type="text"
            inputMode="search"
            spellCheck={false}
            autoComplete="off"
            value={query}
            onChange={(event) => changeQuery(event.target.value)}
            placeholder="Search titles"
            className="w-full border-b border-ink/20 bg-transparent pb-1.5 pr-6 font-mono text-[11px] uppercase tracking-[0.14em] text-ink outline-none transition-colors duration-200 placeholder:text-ink/30 focus:border-ink"
          />
          {query ? (
            <button
              type="button"
              onClick={() => changeQuery('')}
              aria-label="Clear the search"
              className="absolute right-0 top-0 font-mono text-[11px] leading-none text-ink/35 transition-colors hover:text-ink"
            >
              ✕
            </button>
          ) : null}
        </div>
      </div>

      <motion.div layout={!reduce} className="mt-8 border-t border-ink/[0.08]">
        <AnimatePresence initial={false} mode="popLayout">
          {visible.map((post) => (
            <motion.div
              key={post.slug}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <PostRow post={post} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 ? (
        <p className="mt-8 text-[14px] text-muted">
          {query.trim() ? `No titles match "${query.trim()}".` : 'Nothing published under this type yet.'}
        </p>
      ) : null}

      {pageCount > 1 ? (
        <nav aria-label="Newsletter pages" className="mt-8 flex flex-wrap items-center gap-1">
          {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => {
            const isCurrent = number === current;
            return (
              <button
                key={number}
                type="button"
                onClick={() => setPage(number)}
                aria-current={isCurrent ? 'page' : undefined}
                aria-label={`Page ${number}`}
                className={`px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors duration-200 ${
                  isCurrent
                    ? 'text-ink underline decoration-accent decoration-2 underline-offset-[6px]'
                    : 'text-ink/35 hover:text-ink'
                }`}
              >
                {String(number).padStart(2, '0')}
              </button>
            );
          })}
        </nav>
      ) : null}
    </div>
  );
}
