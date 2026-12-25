'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import MediaFrame from '@/components/MediaFrame';
import SectionLabel from '@/components/SectionLabel';
import { Stagger, StaggerItem } from '@/components/Stagger';
import TiltCard from '@/components/TiltCard';

// The About page stage.
//
// One deck of achievement cards, arranged by the year on each card. It opens as a tight stack,
// then fans into a band per stretch of years as the page scrolls, and each band morphs into the
// next: no fade-out, no second set sliding in. The band's years are the label, and the label sits
// inside the same 3D space as the cards, so cards cross in front of it and the parked cards sit
// behind it.
//
// Depth is real: perspective plus translateZ decides what covers what. A fast scroll adds a
// velocity-driven skew to each card, which reads as a directional smear and clears as the card
// lands. A blur filter would flatten the 3D context, so it is a smear instead of a blur.

const BAND_EDGES = [2019, 2022];

function yearOf(item) {
  const fromTitle = String(item.title).match(/\b(19|20)\d{2}\b/);
  if (fromTitle) return Number(fromTitle[0]);
  const fromLine = String(item.line).match(/\b(19|20)\d{2}\b/);
  return fromLine ? Number(fromLine[0]) : null;
}

function spanOf(years) {
  const list = years.filter((year) => typeof year === 'number');
  if (!list.length) return '';
  const min = Math.min(...list);
  const max = Math.max(...list);
  return min === max ? String(min) : `${min} – ${max}`;
}

// A card inside its own band: a fan for a few, a loose grid for more.
function bandLayout(index, total, compact) {
  if (compact) {
    // Phone: two readable columns with a hand-placed tilt, not a fan. A fan on a narrow
    // screen leaves every card but the front one illegible.
    if (total === 1) return { x: 0, y: 0, rotate: -1.6, z: 120, scale: 0.92, opacity: 1 };
    const cols = 2;
    const rows = Math.ceil(total / cols);
    const row = Math.floor(index / cols);
    const col = index % cols;
    const inRow = Math.min(cols, total - row * cols);
    const d = col - (inRow - 1) / 2;
    return {
      x: d * 112,
      y: (row - (rows - 1) / 2) * 134 + 34,
      rotate: (col === 0 ? -3 : 2.4) + row * 0.5,
      z: 120 - row * 16 - Math.abs(d) * 8,
      scale: 0.66,
      opacity: 1,
    };
  }
  if (total <= 3) {
    const mid = (total - 1) / 2;
    const d = index - mid;
    return { x: d * 268, y: Math.abs(d) * 14, rotate: d * 5, z: 120 - Math.abs(d) * 12, scale: 0.94, opacity: 1 };
  }
  const cols = Math.min(4, Math.ceil(total / 2));
  const rows = Math.ceil(total / cols);
  const row = Math.floor(index / cols);
  const col = index % cols;
  const d = col - (cols - 1) / 2;
  return {
    x: d * 252,
    y: (row - (rows - 1) / 2) * 306,
    rotate: d * 2.6,
    z: 110 - Math.abs(d) * 8 - row * 10,
    scale: 0.84,
    opacity: 1,
  };
}

// The closed deck: every card on top of every other.
function stackLayout(seed, compact) {
  return {
    x: Math.sin(seed * 1.7) * (compact ? 5 : 9),
    y: Math.cos(seed * 1.3) * (compact ? 4 : 7),
    rotate: Math.sin(seed * 2.1) * 2.4,
    z: -seed * 5,
    scale: compact ? 0.7 : 0.78,
    opacity: 1,
  };
}

// A card waiting its band: parked behind the label, small and dim.
function parkedLayout(seed, compact) {
  return {
    x: Math.sin(seed) * (compact ? 3 : 6),
    y: Math.cos(seed) * (compact ? 3 : 6),
    rotate: Math.sin(seed * 1.4) * 1.4,
    z: -460 - seed * 6,
    scale: compact ? 0.4 : 0.42,
    opacity: 0.14,
  };
}

function Card({ item, seed, stages, progress, compact }) {
  const frames = stages.map((stage) => {
    if (stage.bandIndex === -1) return stackLayout(seed, compact);
    const seat = stage.members.indexOf(seed);
    if (seat !== -1) return bandLayout(seat, stage.members.length, compact);
    return parkedLayout(seed, compact);
  });

  const times = stages.map((_, i) => (stages.length === 1 ? 0 : i / (stages.length - 1)));
  const pick = (key) => frames.map((frame) => frame[key]);

  const x = useTransform(progress, times, pick('x'));
  const y = useTransform(progress, times, pick('y'));
  const rotate = useTransform(progress, times, pick('rotate'));
  const z = useTransform(progress, times, pick('z'));
  const scale = useTransform(progress, times, pick('scale'));
  const opacity = useTransform(progress, times, pick('opacity'));

  const width = compact ? 132 : 226;
  const height = compact ? 196 : 286;

  return (
    <motion.div
      className="absolute left-1/2 top-1/2"
      style={{
        width,
        height,
        marginLeft: -width / 2,
        marginTop: -height / 2,
        x,
        y,
        z,
        rotate,
        scale,
        opacity,
        transformStyle: 'preserve-3d',
      }}
    >
      <article className="flex h-full w-full flex-col overflow-hidden border border-ink/[0.1] bg-white shadow-[0_20px_44px_-30px_rgba(17,17,17,0.55)]">
        <MediaFrame src={item.imageSrc} label="Picture" ratio="aspect-[4/3]" />
        <div className="flex min-h-0 flex-1 flex-col px-3 pb-3 pt-2.5">
          <div className="flex items-start justify-between gap-1.5">
            <h3 className={`${compact ? 'text-[10px]' : 'text-[13px]'} font-medium leading-[1.2] tracking-[-0.01em]`}>
              {item.title}
            </h3>
            {item.placeholder ? (
              <span className="mt-0.5 shrink-0 border border-ink/15 px-1 py-0.5 font-mono text-[7px] uppercase tracking-[0.1em] text-ink/40">
                Sample
              </span>
            ) : null}
          </div>
          <p className={`mt-1.5 ${compact ? 'line-clamp-2 text-[8.5px]' : 'line-clamp-3 text-[11px]'} leading-[1.35] text-muted`}>
            {item.line}
          </p>
        </div>
      </article>
    </motion.div>
  );
}

function StaticGroups({ groups }) {
  return (
    <div className="space-y-20">
      {groups.map((group) => (
        <section key={group.title}>
          <SectionLabel
            action={
              <span className="font-mono text-[10px] uppercase tracking-[0.14em]">
                {group.items.length} {group.items.length === 1 ? 'card' : 'cards'}
              </span>
            }
          >
            {group.title}
          </SectionLabel>

          <div className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-2">
            {group.kicker ? <p className="text-[13px] uppercase tracking-[0.12em] text-ink/40">{group.kicker}</p> : null}
            {group.note ? <p className="text-[13px] text-muted">{group.note}</p> : null}
          </div>

          <Stagger className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" gap={0.08}>
            {group.items.map((item, itemIndex) => (
              <StaggerItem key={`${group.title}-${itemIndex}`} y={22}>
                <TiltCard className="h-full">
                  <article className="group flex h-full flex-col border border-ink/[0.09] bg-white p-4 transition-colors duration-300 hover:border-accent/40">
                    <MediaFrame src={item.imageSrc} label="Picture · 4:3" ratio="aspect-[4/3]" />
                    <div className="flex flex-1 flex-col px-1 pt-5">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-[17px] font-medium leading-snug tracking-[-0.015em]">{item.title}</h3>
                        {item.placeholder ? (
                          <span className="mt-0.5 shrink-0 border border-ink/15 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-ink/40">
                            Sample
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{item.line}</p>
                    </div>
                  </article>
                </TiltCard>
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      ))}
    </div>
  );
}

export default function AboutStack({ groups }) {
  const reduce = useReducedMotion();
  const sectionRef = useRef(null);
  const [compact, setCompact] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 767px)');
    const apply = () => setCompact(query.matches);
    apply();
    query.addEventListener('change', apply);
    return () => query.removeEventListener('change', apply);
  }, []);

  // Every card, tagged with the year that puts it in a band.
  const cards = useMemo(() => {
    const flat = groups.flatMap((group, groupIndex) =>
      group.items.map((item, cardIndex) => ({
        item,
        groupIndex,
        cardIndex,
        year: yearOf(item),
      }))
    );
    return flat.map((card, index) => ({ ...card, seed: index + 1 }));
  }, [groups]);

  const bands = useMemo(() => {
    const buckets = [[], [], []];
    cards.forEach((card) => {
      const year = card.year;
      if (year === null) buckets[1].push(card);
      else if (year <= BAND_EDGES[0]) buckets[0].push(card);
      else if (year <= BAND_EDGES[1]) buckets[1].push(card);
      else buckets[2].push(card);
    });
    return buckets
      .map((bucket, index) => {
        const sorted = [...bucket].sort((a, b) => (a.year || 0) - (b.year || 0));
        return {
          index,
          cards: sorted,
          years: spanOf(sorted.map((card) => card.year)),
        };
      })
      .filter((band) => band.cards.length > 0);
  }, [cards]);

  // A band is one stage on a desktop. On a phone the same band is split into chunks of four,
  // because eight cards cannot sit readable in one pinned phone viewport.
  const stages = useMemo(() => {
    const chunk = compact ? 4 : 99;
    const out = [
      {
        bandIndex: -1,
        label: spanOf(cards.map((card) => card.year)),
        kicker: 'Everything at once',
        members: [],
      },
    ];
    bands.forEach((band) => {
      const seeds = band.cards.map((card) => card.seed);
      for (let start = 0; start < seeds.length; start += chunk) {
        out.push({
          bandIndex: band.index,
          label: band.years,
          kicker: `${band.cards.length} ${band.cards.length === 1 ? 'card' : 'cards'}`,
          members: seeds.slice(start, start + chunk),
        });
      }
    });
    return out;
  }, [bands, cards, compact]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const progress = useSpring(scrollYProgress, { stiffness: 150, damping: 32, mass: 0.32 });

  const velocity = useVelocity(progress);
  const smoothVelocity = useSpring(velocity, { stiffness: 130, damping: 30 });
  const skew = useTransform(smoothVelocity, [-0.8, 0, 0.8], compact ? [-1.2, 0, 1.2] : [-2.4, 0, 2.4], {
    clamp: true,
  });

  const last = Math.max(1, stages.length - 1);
  useMotionValueEvent(progress, 'change', (value) => {
    const next = Math.min(stages.length - 1, Math.max(0, Math.round(value * last)));
    setActive((current) => (current === next ? current : next));
  });

  if (reduce) return <StaticGroups groups={groups} />;

  const stage = stages[active];
  // One tick per band, even when a band is split into several phone-sized stages.
  const ticks = stages.filter(
    (entry, index) => stages.findIndex((other) => other.bandIndex === entry.bandIndex) === index
  );

  return (
    <div ref={sectionRef} className="relative" style={{ height: `${last * (compact ? 58 : 86) + 100}vh` }}>
      <div className="sticky top-[64px] h-[calc(100svh-64px)] overflow-hidden sm:top-[72px] sm:h-[calc(100svh-72px)]">
        <div className="mx-auto flex h-full w-full max-w-content flex-col justify-center px-5 sm:px-8">
          <div className="flex items-baseline justify-between gap-4 border-b border-ink/[0.08] pb-3">
            <p className="label">
              <span className="text-accent">.</span>the record
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              {String(active).padStart(2, '0')} / {String(last).padStart(2, '0')}
              {stage.kicker ? ` · ${stage.kicker}` : ''}
            </p>
          </div>

          <div
            className="relative mx-auto mt-4 w-full"
            style={{
              height: compact ? 430 : 620,
              perspective: compact ? 1000 : 1600,
              perspectiveOrigin: '50% 50%',
            }}
          >
            <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d' }}>
              {/* The label sits inside the 3D space, behind the cards, so cards cross in front of it. */}
              <div
                className={`pointer-events-none absolute inset-0 flex flex-col items-center text-center ${
                  compact ? 'justify-start pt-1' : 'justify-center'
                }`}
                style={{ transform: 'translateZ(-200px)' }}
              >
                <motion.p
                  key={`label-${stage.label}-${active}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className={`font-medium leading-none tracking-[-0.055em] ${
                    compact ? 'text-[3.1rem]' : 'text-[clamp(4.2rem,10.5vw,8.5rem)]'
                  }`}
                >
                  {stage.label}
                </motion.p>
              </div>

              {cards.map((card) => (
                <motion.div
                  key={`card-${card.seed}`}
                  className="absolute inset-0"
                  style={{ skewY: skew, transformStyle: 'preserve-3d' }}
                >
                  <Card
                    item={card.item}
                    seed={card.seed}
                    stages={stages}
                    progress={progress}
                    compact={compact}
                  />
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {ticks.map((entry, index) => (
              <span
                key={`tick-${entry.label}-${index}`}
                data-stack={entry.bandIndex === -1 ? 'true' : undefined}
                hidden={compact && entry.bandIndex === -1 ? true : undefined}
                className={`font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                  entry.bandIndex === stage.bandIndex ? 'text-ink' : 'text-ink/30'
                }`}
              >
                {entry.label || 'stack'}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
