'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import ProjectRow from '@/components/ProjectRow';
import Reveal from '@/components/Reveal';

export default function ProjectExplorer({ projects }) {
  const tags = useMemo(() => {
    const counts = new Map();
    projects.forEach((project) => {
      (project.tags || []).forEach((tag) => counts.set(tag, (counts.get(tag) || 0) + 1));
    });
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 6)
      .map(([tag]) => tag);
  }, [projects]);

  const [active, setActive] = useState('All');
  const shown = active === 'All' ? projects : projects.filter((project) => (project.tags || []).includes(active));

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 pb-8">
        {['All', ...tags].map((tag) => {
          const isActive = tag === active;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => setActive(tag)}
              aria-pressed={isActive}
              className={`relative border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                isActive
                  ? 'border-accent bg-accent text-white'
                  : 'border-ink/12 text-muted hover:border-ink/30 hover:text-ink'
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>

      <motion.div layout>
        {shown.map((project, index) => (
          <Reveal key={project.slug} delay={Math.min(index * 0.05, 0.2)} y={18}>
            <ProjectRow project={project} />
          </Reveal>
        ))}
      </motion.div>

      {shown.length === 0 ? <p className="py-12 text-[14px] text-muted">Nothing tagged “{active}” yet.</p> : null}
    </div>
  );
}
