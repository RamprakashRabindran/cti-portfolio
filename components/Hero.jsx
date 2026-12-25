'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import ArcField from '@/components/ArcField';
import SplitWords from '@/components/SplitWords';

const ease = [0.22, 1, 0.36, 1];

export default function Hero({ site }) {
  const reduce = useReducedMotion();
  const words = site.rotating?.length ? site.rotating : ['Asia-Pacific'];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce || words.length < 2) return undefined;
    const timer = setInterval(() => setIndex((current) => (current + 1) % words.length), 3000);
    return () => clearInterval(timer);
  }, [reduce, words.length]);

  const rise = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease },
        };

  return (
    <section className="pt-12 sm:pt-16">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/[0.08] pb-5">
        <motion.p className="text-[14px] text-ink" {...rise(0.05)}>
          {site.greeting}
        </motion.p>
        <motion.p className="label flex items-center gap-2.5 text-live" {...rise(0.1)}>
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-live" />
          </span>
          {site.availability}
        </motion.p>
      </div>

      <div className="relative mt-10 sm:mt-16">
        <ArcField className="hidden sm:block" />

        <h1 className="relative max-w-[19ch] text-[clamp(2.5rem,6.2vw,4.8rem)] font-medium leading-[1.02] tracking-[-0.045em]">
          <SplitWords className="block" text={site.headline_prefix} delay={0.1} />
          <span className="block overflow-hidden pb-1">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={words[index]}
                initial={reduce ? false : { y: '105%' }}
                animate={{ y: 0 }}
                exit={reduce ? {} : { y: '-105%' }}
                transition={{ duration: 0.55, ease }}
                className="block text-accent"
              >
                {words[index]}
              </motion.span>
            </AnimatePresence>
          </span>
        </h1>
      </div>

      {site.intro_lead || site.intro_body ? (
        <motion.div className="mt-10 max-w-2xl" {...rise(0.24)}>
          {site.intro_lead ? (
            <p className="text-[19px] leading-[1.45] tracking-[-0.015em] text-ink sm:text-[22px]">
              <SplitWords text={site.intro_lead} delay={0.3} stagger={0.035} />
            </p>
          ) : null}
          {site.intro_body ? (
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">{site.intro_body}</p>
          ) : null}
        </motion.div>
      ) : null}

      <motion.div className="mt-10 flex flex-col gap-8 sm:mt-12 sm:flex-row sm:items-end sm:justify-between" {...rise(0.32)}>
        <p className="max-w-xl border-l border-ink/15 pl-4 text-[16px] leading-relaxed text-muted sm:text-[17px]">
          {site.statement}
        </p>

        <div className="flex shrink-0 items-center gap-6">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 border-b border-ink pb-1 text-[14px] font-medium transition-colors hover:border-accent hover:text-accent"
          >
            See the work
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
          </Link>
          <Link href="/blog" className="text-[14px] text-muted transition-colors hover:text-ink">
            Newsletter
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
