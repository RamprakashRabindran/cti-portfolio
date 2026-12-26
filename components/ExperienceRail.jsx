'use client';

import { useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion';

// The experience rail.
//
// Three roles, stacked. One white panel glides between them: the row the pointer is over (or the
// one he taps on a phone) opens, and the line under it unfolds while the others sit quiet. It is
// the same paper language as the achievements deck, and it moves one thing at a time.
//
// The panel and the accent dot share a layoutId each, so framer animates them between rows
// instead of cutting, which is what makes the section feel picked up rather than clicked.

const PANEL_SPRING = { type: 'spring', stiffness: 320, damping: 34, mass: 0.9 };

function Rail({ roles, active, setActive, reduce }) {
  return (
    <div className="relative mt-6">
      <LayoutGroup>
        {roles.map((role, index) => {
          const isActive = active === index;
          return (
            <motion.div
              key={`${role.role}-${index}`}
              layout={!reduce}
              transition={PANEL_SPRING}
              className="relative border-t border-ink/[0.08] last:border-b"
              onPointerEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              onClick={() => setActive(index)}
              tabIndex={0}
              role="button"
              aria-expanded={isActive}
              aria-label={`${role.role}, ${role.duration}`}
            >
              {isActive ? (
                <motion.span
                  layoutId={reduce ? undefined : 'experience-panel'}
                  transition={PANEL_SPRING}
                  className="pointer-events-none absolute inset-x-0 inset-y-0 -mx-2 bg-white shadow-[0_18px_44px_-38px_rgba(17,17,17,0.5)] sm:-mx-4"
                  aria-hidden
                />
              ) : null}

              <div className="relative flex gap-4 px-2 py-5 sm:gap-6 sm:px-4">
                <div className="relative mt-2 h-2 w-2 shrink-0">
                  <span className="absolute inset-0 rounded-full bg-ink/15" aria-hidden />
                  {isActive ? (
                    <motion.span
                      layoutId={reduce ? undefined : 'experience-dot'}
                      transition={PANEL_SPRING}
                      className="absolute inset-0 rounded-full bg-accent"
                      aria-hidden
                    />
                  ) : null}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h3
                      className={`text-[17px] font-medium leading-snug tracking-[-0.015em] transition-colors duration-300 sm:text-[19px] ${
                        isActive ? 'text-ink' : 'text-ink/45'
                      }`}
                    >
                      {role.role}
                      {role.current ? (
                        <span className="ml-2 align-middle font-mono text-[9px] uppercase tracking-[0.14em] text-live">
                          now
                        </span>
                      ) : null}
                    </h3>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/40">
                      {role.duration}
                      {role.period ? ` · ${role.period}` : ''}
                    </p>
                  </div>

                  {role.employer ? (
                    <p className={`mt-1 text-[13px] transition-colors duration-300 ${isActive ? 'text-muted' : 'text-ink/30'}`}>
                      {role.employer}
                    </p>
                  ) : null}

                  <AnimatePresence initial={false}>
                    {isActive && role.summary ? (
                      <motion.p
                        key="summary"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                        className="max-w-xl overflow-hidden text-[14.5px] leading-relaxed text-muted"
                      >
                        <span className="block pt-2.5">{role.summary}</span>
                      </motion.p>
                    ) : null}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          );
        })}
      </LayoutGroup>
    </div>
  );
}

export default function ExperienceRail({ roles }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  if (!roles || roles.length === 0) return null;

  return (
    <section aria-label="Experience">
      <div className="flex items-baseline justify-between gap-6 border-b border-ink/[0.08] pb-4">
        <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink">
          <span className="text-accent">.</span>experience
        </h2>
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
          {roles.length} {roles.length === 1 ? 'role' : 'roles'}
        </p>
      </div>

      <Rail roles={roles} active={active} setActive={setActive} reduce={reduce} />
    </section>
  );
}
