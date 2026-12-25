'use client';

import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';

/**
 * Cursor-responsive card. The card leans towards the pointer and settles back
 * on leave. Touch and reduced-motion get the plain element.
 */
export default function TiltCard({ children, className = '', max = 5, lift = 1.008 }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 220, damping: 20, mass: 0.35 });
  const springY = useSpring(pointerY, { stiffness: 220, damping: 20, mass: 0.35 });
  const rotateY = useTransform(springX, [-0.5, 0.5], [-max, max]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [max, -max]);

  if (reduce) return <div className={className}>{children}</div>;

  function handleMove(event) {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function handleLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      whileHover={{ scale: lift }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
