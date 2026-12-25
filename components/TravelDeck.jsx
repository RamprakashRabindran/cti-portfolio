'use client';

import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import MediaFrame from '@/components/MediaFrame';

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function TripCard({ trip, index, progress, total, onNext }) {
  const offset = useTransform(progress, (value) => index - value);
  const y = useTransform(offset, (value) => (value < 0 ? `${value * 112}%` : `${value * 7}px`));
  const x = useTransform(offset, (value) => (value < 0 ? value * 26 : 0));
  const scale = useTransform(offset, (value) => clamp(1 - Math.abs(value) * 0.026, 0.88, 1));
  const rotate = useTransform(offset, (value) => (value < 0 ? value * 4 : value * 0.7));
  const rotateX = useTransform(offset, (value) => clamp(value * -2.5, -9, 9));
  const opacity = useTransform(offset, (value) => (value < 0 ? clamp(1 + value * 1.15, 0, 1) : 1));
  const contentOpacity = useTransform(offset, (value) =>
    value < 0 ? clamp(1 + value * 2.6, 0, 1) : 1
  );
  const zIndex = 200 - index;

  return (
    <motion.article
      style={{ x, y, scale, rotate, rotateX, opacity, zIndex, transformPerspective: 1200 }}
      className="absolute inset-x-0 top-0 flex h-full flex-col overflow-hidden border border-ink/[0.1] bg-white shadow-[0_24px_60px_-40px_rgba(17,17,17,0.45)]"
    >
      <motion.div style={{ opacity: contentOpacity }} className="flex h-full min-h-0 flex-col">
      <div className="relative">
        <MediaFrame src={trip.imageSrc} label="Cover photo · 16:9" ratio="aspect-[16/9]" />
        <span className="absolute right-3 top-3 border border-ink/15 bg-white/90 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/45">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>

      <div className="flex min-h-0 flex-1 flex-col px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
        <div className="flex items-baseline justify-between gap-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">{trip.date}</p>
          {trip.placeholder ? (
            <span className="border border-ink/15 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-ink/40">
              Placeholder
            </span>
          ) : null}
        </div>

        <h3 className="mt-3 text-[clamp(1.7rem,4.4vw,2.5rem)] font-medium leading-[1.02] tracking-[-0.04em]">
          {trip.place}
          {trip.country ? <span className="text-ink/30">, {trip.country}</span> : null}
        </h3>

        <p className="mt-3 max-w-[42ch] text-[14px] leading-relaxed text-muted">{trip.line}</p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          {trip.video ? (
            <a
              href={trip.video}
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex items-center gap-2 border-b border-ink pb-1 text-[13px] font-medium transition-colors hover:border-accent hover:text-accent"
            >
              Watch the reel
              <span aria-hidden className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                ↗
              </span>
            </a>
          ) : (
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/25">Video link in CMS</span>
          )}

          <button
            type="button"
            onClick={onNext}
            className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-ink"
          >
            Next ↗
          </button>
        </div>
      </div>
      </motion.div>
    </motion.article>
  );
}

function StaticDeck({ trips }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {trips.map((trip, index) => (
        <article key={`${trip.place}-${index}`} className="flex flex-col border border-ink/[0.1] bg-white">
          <MediaFrame src={trip.imageSrc} label="Cover photo · 16:9" ratio="aspect-[16/9]" />
          <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">{trip.date}</p>
            <h3 className="mt-3 text-[1.5rem] font-medium leading-[1.05] tracking-[-0.035em]">
              {trip.place}
              {trip.country ? <span className="text-ink/30">, {trip.country}</span> : null}
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-muted">{trip.line}</p>
            {trip.video ? (
              <a
                href={trip.video}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-4 inline-flex items-center gap-2 border-b border-ink pb-1 text-[13px] font-medium transition-colors hover:border-accent hover:text-accent"
              >
                Watch the reel ↗
              </a>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}

export default function TravelDeck({ trips }) {
  const reduce = useReducedMotion();
  const sectionRef = useRef(null);
  const [active, setActive] = useState(0);
  const total = trips.length;
  const last = Math.max(1, total - 1);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const progress = useTransform(scrollYProgress, [0, 1], [0, last]);

  useMotionValueEvent(progress, 'change', (value) => {
    const next = clamp(Math.round(value), 0, last);
    setActive((current) => (current === next ? current : next));
  });

  if (reduce) return <StaticDeck trips={trips} />;

  function goTo(index) {
    const node = sectionRef.current;
    if (!node) return;
    const top = node.getBoundingClientRect().top + window.scrollY;
    const range = node.offsetHeight - window.innerHeight;
    const target = clamp(index, 0, last) / last;
    window.scrollTo({ top: top + target * range, behavior: 'smooth' });
  }

  return (
    <div ref={sectionRef} className="relative" style={{ height: `${Math.max(2, total) * 78 + 30}vh` }}>
      <div className="sticky top-[64px] h-[calc(100svh-64px)] overflow-hidden sm:top-[72px] sm:h-[calc(100svh-72px)]">
        <div className="mx-auto flex h-full w-full max-w-content items-center px-5 sm:px-8">
          <div className="flex w-full items-center gap-10">
            <motion.div
              className="relative mx-auto h-[clamp(390px,58vh,540px)] w-full max-w-[640px] cursor-grab active:cursor-grabbing"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.14}
              onDragEnd={(event, info) => {
                if (info.offset.x < -70) goTo(active + 1);
                else if (info.offset.x > 70) goTo(active - 1);
              }}
            >
              {trips.map((trip, index) => (
                <TripCard
                  key={`${trip.place}-${index}`}
                  trip={trip}
                  index={index}
                  progress={progress}
                  total={total}
                  onNext={() => goTo(active + 1)}
                />
              ))}
            </motion.div>

            <div className="hidden w-[190px] shrink-0 lg:block">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                {String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </p>
              <p className="mt-3 text-[19px] font-medium leading-tight tracking-[-0.02em]">{trips[active]?.place}</p>
              <p className="mt-1 text-[12px] text-muted">{trips[active]?.date}</p>

              <ul className="mt-8 space-y-3">
                {trips.map((trip, index) => (
                  <li key={`${trip.place}-tick-${index}`}>
                    <button
                      type="button"
                      onClick={() => goTo(index)}
                      aria-label={`Go to ${trip.place}`}
                      aria-current={index === active}
                      className="group flex w-full items-center gap-3 text-left"
                    >
                      <span
                        aria-hidden
                        className={`h-px transition-all duration-300 ${
                          index === active ? 'w-8 bg-accent' : 'w-4 bg-ink/20 group-hover:w-6 group-hover:bg-ink/40'
                        }`}
                      />
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                          index === active ? 'text-ink' : 'text-ink/35 group-hover:text-ink/70'
                        }`}
                      >
                        {trip.place}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[9px] uppercase tracking-[0.16em] text-ink/30 lg:hidden">
          Drag the card, or keep scrolling
        </div>
      </div>
    </div>
  );
}
