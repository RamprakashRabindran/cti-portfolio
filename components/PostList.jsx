'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import PostRow from '@/components/PostRow';

const TYPES = ['All', 'VIA', 'TIA', 'Vulnerability Assessment'];

export default function PostList({ posts }) {
  const [active, setActive] = useState('All');
  const reduce = useReducedMotion();

  const counts = useMemo(() => {
    const map = { All: posts.length };
    for (const type of TYPES.slice(1)) {
      map[type] = posts.filter((post) => post.category === type).length;
    }
    return map;
  }, [posts]);

  const visible = useMemo(
    () => (active === 'All' ? posts : posts.filter((post) => post.category === active)),
    [active, posts],
  );

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by type">
        {TYPES.map((type) => {
          const isActive = type === active;
          return (
            <button
              key={type}
              type="button"
              onClick={() => setActive(type)}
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

      {visible.length === 0 ? (
        <p className="mt-10 text-[14px] text-muted">Nothing published under this type yet.</p>
      ) : null}
    </div>
  );
}
