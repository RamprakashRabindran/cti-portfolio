'use client';

import { motion, useReducedMotion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1];

/**
 * Word-by-word mask reveal. The static wrapper is what the viewport observes,
 * the words themselves slide up inside it. Reduced motion gets plain text.
 */
export default function SplitWords({ text, className = '', delay = 0, stagger = 0.05, once = true }) {
  const reduce = useReducedMotion();
  const words = String(text || '').split(' ').filter(Boolean);

  if (reduce || words.length === 0) return <span className={className}>{text}</span>;

  return (
    <motion.span
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: '-40px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-flex overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: '115%' }, show: { y: 0, transition: { duration: 0.72, ease } } }}
          >
            {word}
          </motion.span>
          {index < words.length - 1 ? <span aria-hidden>&nbsp;</span> : null}
        </span>
      ))}
    </motion.span>
  );
}
