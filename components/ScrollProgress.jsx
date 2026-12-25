'use client';

import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });
  const dotTop = useTransform(progress, [0, 1], ['0%', '100%']);
  const reduce = useReducedMotion();

  if (reduce) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed right-4 top-0 z-50 hidden h-screen w-[2px] lg:block">
      <div className="absolute inset-y-0 left-0 w-px bg-ink/[0.08]" />
      <motion.div style={{ scaleY: progress }} className="absolute inset-y-0 left-0 w-px origin-top bg-accent/70" />
      <motion.span
        style={{ top: dotTop }}
        className="absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
      />
    </div>
  );
}
