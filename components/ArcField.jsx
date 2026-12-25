'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'framer-motion';

/**
 * Two thin arc halves that rotate apart and spread as the section scrolls.
 * Scroll-linked, so the object changes state with the page rather than looping.
 */
export default function ArcField({ className = '' }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 20%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.4 });

  const rotateLeft = useTransform(progress, [0, 1], [0, -16]);
  const rotateRight = useTransform(progress, [0, 1], [0, 16]);
  const spread = useTransform(progress, [0, 1], [0, 22]);
  const leftX = useTransform(spread, (value) => -value);
  const dotY = useTransform(progress, [0, 1], ['-8%', '108%']);

  return (
    <div ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      <div className="relative mx-auto flex h-full w-full items-center justify-center">
        <div className="relative aspect-square w-[min(78vw,640px)]">
          <motion.div
            className="absolute inset-0"
            style={reduce ? undefined : { rotate: rotateLeft, x: leftX }}
          >
            <svg viewBox="0 0 400 400" className="h-full w-full" fill="none">
              <path d="M200 34 A166 166 0 0 0 200 366" stroke="rgba(17,17,17,0.16)" strokeWidth="1" />
              <path d="M200 70 A130 130 0 0 0 200 330" stroke="rgba(17,17,17,0.07)" strokeWidth="1" />
            </svg>
          </motion.div>

          <motion.div
            className="absolute inset-0"
            style={reduce ? undefined : { rotate: rotateRight, x: spread }}
          >
            <svg viewBox="0 0 400 400" className="h-full w-full" fill="none">
              <path d="M200 34 A166 166 0 0 1 200 366" stroke="rgba(17,17,17,0.16)" strokeWidth="1" />
              <path d="M200 70 A130 130 0 0 1 200 330" stroke="rgba(17,17,17,0.07)" strokeWidth="1" />
            </svg>
          </motion.div>

          {reduce ? null : (
            <motion.span
              className="absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-accent"
              style={{ top: dotY }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
