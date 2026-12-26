'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import MediaFrame from '@/components/MediaFrame';
import SectionLabel from '@/components/SectionLabel';
import { Stagger, StaggerItem } from '@/components/Stagger';
import TiltCard from '@/components/TiltCard';

// The achievements deck.
//
// One loose stack of cards floating on the paper, running sideways. Pick it up and flick left or
// right, or turn the wheel: the card in front tips away and dims into the deck while the next one
// slides in from the right. Scrolling advances the same deck a card at a time, so it works for
// someone who never touches the mouse.
//
// The cards sit in real perspective. Each one carries its own depth, a slight hand-placed tilt
// and a soft shadow, so the stack reads as paper rather than as a flat carousel. Only the front
// card is in focus; the ones behind are dimmed, and only the first few are visible at all, which
// is what keeps a fifteen-card deck from looking busy.

const STEP_VH = { desktop: 18, phone: 16 };
const VISIBLE_DEPTH = 4;

function yearOf(item) {
  const fromTitle = String(item.title).match(/\b(19|20)\d{2}\b/);
  if (fromTitle) return Number(fromTitle[0]);
  const fromLine = String(item.line).match(/\b(19|20)\d{2}\b/);
  return fromLine ? Number(fromLine[0]) : null;
}

// Where a card sits when it is `depth` places behind the front of the deck. The deck runs
// horizontally: cards wait to the right of the front one and travel leftwards as they are used.
function seatFor(depth, compact) {
  if (depth === 0) {
    return { x: 0, y: 0, z: 0, rotate: 0, rotateY: 0, scale: 1, opacity: 1 };
  }
  if (depth > VISIBLE_DEPTH) {
    // Out of sight: parked deep behind the deck. A card leaving the front animates here, which
    // is what makes the outgoing card read as tipping away and dimming rather than fading out.
    return { x: -120, y: -14, z: -520, rotate: -8, rotateY: 0, scale: 0.9, opacity: 0 };
  }
  const step = compact ? 16 : 30;
  return {
    x: depth * step,
    y: depth * 4,
    z: -depth * 70,
    rotate: depth * 1.1,
    rotateY: -depth * 2,
    scale: 1 - depth * 0.01,
    opacity: 1 - depth * 0.1,
  };
}

// The card that has just left the front: it slides away to the left, tips and dims over the deck
// rather than dissolving where it stood. It then parks out of sight behind the stack.
const LEAVING_SEAT = { x: -96, y: -10, z: 20, rotate: -9, rotateY: -10, scale: 1.02, opacity: 0 };

const DECK_TRANSITION = { type: 'spring', stiffness: 250, damping: 26, mass: 1 };

function DeckCard({ card, depth, isFront, departed, compact, pull }) {
  const seat = departed ? LEAVING_SEAT : seatFor(depth, compact);
  const width = compact ? 252 : 322;
  const height = compact ? 336 : 386;

  // While a card is being dragged, the front card turns into the gesture and the card behind
  // slides a little towards it, so the deck feels picked up rather than clicked.
  const lean = useTransform(pull, [-1, 0, 1], [-7, 0, 7]);
  const slide = useTransform(pull, (value) => (depth === 1 ? -Math.abs(value) * 14 : 0));

  return (
    <motion.div
      className="absolute left-1/2 top-1/2"
      style={{
        width,
        height,
        marginLeft: -width / 2,
        marginTop: -height / 2,
        transformStyle: 'preserve-3d',
        pointerEvents: isFront ? 'auto' : 'none',
      }}
      animate={seat}
      transition={
        departed
          ? { ...DECK_TRANSITION, opacity: { duration: 0.45, ease: [0.4, 0, 0.2, 1] } }
          : DECK_TRANSITION
      }
      aria-hidden={depth === 0 ? undefined : true}
    >
      <motion.div className="h-full w-full" style={{ x: slide, transformStyle: 'preserve-3d' }}>
        <motion.div
          className="h-full w-full"
          style={{ rotateY: isFront ? lean : 0, transformStyle: 'preserve-3d' }}
          drag={isFront ? 'x' : false}
          dragElastic={0.32}
          dragConstraints={{ left: 0, right: 0 }}
          dragSnapToOrigin
          onDrag={(event, info) => pull.set(Math.max(-1, Math.min(1, info.offset.x / 110)))}
          onDragEnd={(event, info) => {
            pull.set(0);
            const forward = info.offset.x < -58 || info.velocity.x < -420;
            const back = info.offset.x > 58 || info.velocity.x > 420;
            if (forward) card.onStep(1);
            else if (back) card.onStep(-1);
          }}
        >
          <article
            className={`flex h-full w-full flex-col overflow-hidden border border-ink/[0.09] bg-white ${
              isFront ? 'shadow-[0_22px_50px_-38px_rgba(17,17,17,0.55)]' : 'shadow-[0_14px_34px_-30px_rgba(17,17,17,0.4)]'
            }`}
          >
            <motion.div
              className="flex h-full w-full flex-col"
              animate={{ opacity: isFront ? 1 : 0 }}
              transition={{ duration: isFront ? 0.4 : 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
            <MediaFrame src={card.item.imageSrc} label="Picture · 4:3" ratio="aspect-[4/3]" />
            <div className={`flex min-h-0 flex-1 flex-col ${compact ? 'px-3.5 pb-3.5 pt-2.5' : 'px-4 pb-4 pt-3'}`}>
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink/35">
                  {card.year ? card.year : card.group}
                </p>
                {card.item.placeholder ? (
                  <span className="shrink-0 border border-ink/15 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-ink/40">
                    Sample
                  </span>
                ) : null}
              </div>
              <h3
                className={`mt-2 font-medium leading-[1.25] tracking-[-0.015em] ${
                  compact ? 'text-[13.5px]' : 'text-[15px]'
                }`}
              >
                {card.item.title}
              </h3>
              <p
                className={`mt-2 ${compact ? 'line-clamp-3 text-[11.5px]' : 'line-clamp-4 text-[12.5px]'} leading-[1.45] text-muted`}
              >
                {card.item.line}
              </p>
            </div>
            </motion.div>
          </article>
        </motion.div>
      </motion.div>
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

export default function AchievementDeck({ groups }) {
  const reduce = useReducedMotion();
  const sectionRef = useRef(null);
  const [compact, setCompact] = useState(false);
  const [index, setIndex] = useState(0);
  const [touched, setTouched] = useState(false);
  const pull = useMotionValue(0);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 767px)');
    const apply = () => setCompact(query.matches);
    apply();
    query.addEventListener('change', apply);
    return () => query.removeEventListener('change', apply);
  }, []);

  // The deck runs in time order, which is what makes the year label on the front card mean
  // something as you flick through.
  const cards = useMemo(() => {
    const flat = groups.flatMap((group) =>
      group.items.map((item) => ({ item, group: group.title, year: yearOf(item) }))
    );
    return flat
      .map((card, order) => ({ ...card, order }))
      .sort((a, b) => {
        const ay = a.year === null ? 9999 : a.year;
        const by = b.year === null ? 9999 : b.year;
        return ay - by || a.order - b.order;
      });
  }, [groups]);

  const lastIndexRef = useRef(0);
  useEffect(() => {
    lastIndexRef.current = index;
  }, [index]);

  const total = cards.length;
  const last = Math.max(1, total - 1);
  const stepVh = compact ? STEP_VH.phone : STEP_VH.desktop;

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    const next = Math.min(last, Math.max(0, Math.round(value * last)));
    setIndex((current) => (current === next ? current : next));
  });

  // A step moves the page by exactly one card's worth of the pinned track. The stage is sticky,
  // so that scroll is invisible on screen: the deck advances and nothing else shifts.
  const step = useCallback(
    (direction) => {
      setTouched(true);
      const node = sectionRef.current;
      if (!node) return;
      const travel = node.offsetHeight - window.innerHeight;
      const perStep = travel / last;
      window.scrollBy({ top: direction * perStep, behavior: 'auto' });
    },
    [last]
  );

  if (reduce) return <StaticGroups groups={groups} />;

  const front = cards[Math.min(index, total - 1)] || cards[0];

  return (
    <div ref={sectionRef} data-deck data-deck-index={index} className="relative" style={{ height: `${last * stepVh + 100}vh` }}>
      <div className="sticky top-[64px] h-[calc(100svh-64px)] overflow-hidden sm:top-[72px] sm:h-[calc(100svh-72px)]">
        <div className="mx-auto flex h-full w-full max-w-content flex-col justify-center px-5 sm:px-8">
          <div className="flex items-baseline justify-between gap-4 border-b border-ink/[0.08] pb-3">
            <p className="label">
              <span className="text-accent">.</span>achievements
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              {front && front.year ? <span className="text-ink">{front.year}</span> : null}
              {front && front.year ? ' · ' : null}
              {String(Math.min(index + 1, total)).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </p>
          </div>

          <div
            className="relative mx-auto mt-2 w-full outline-none focus-visible:ring-1 focus-visible:ring-accent/40"
            tabIndex={0}
            role="group"
            aria-label="Achievements. One card at a time: drag, scroll, or use the arrow keys."
            onKeyDown={(event) => {
              if (event.key === 'ArrowRight' || event.key === 'ArrowDown' || event.key === 'PageDown') {
                event.preventDefault();
                step(1);
              } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp' || event.key === 'PageUp') {
                event.preventDefault();
                step(-1);
              }
            }}
            style={{
              height: compact ? 460 : 640,
              perspective: compact ? 1000 : 1500,
              perspectiveOrigin: '50% 50%',
            }}
          >
            <div
              className="absolute inset-0"
              style={{
                transformStyle: 'preserve-3d',
                // The stack waits to the right of the front card, so the group is nudged left to
                // sit optically centred on the page.
                transform: compact ? 'translateX(-26px)' : 'translateX(-48px)',
              }}
            >
              {cards.map((card, cardIndex) => {
                const depth = (cardIndex - index + total) % total;
                return (
                  <DeckCard
                    key={`${card.group}-${cardIndex}`}
                    card={{ ...card, onStep: step }}
                    depth={depth}
                    isFront={depth === 0}
                    departed={cardIndex === lastIndexRef.current && index !== lastIndexRef.current}
                    compact={compact}
                    pull={pull}
                  />
                );
              })}
            </div>
          </div>

          <div className="mt-1 flex h-4 items-center justify-center">
            <motion.p
              animate={{ opacity: touched ? 0 : 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/35"
            >
              {compact ? 'Swipe to cycle' : 'Drag to cycle'}
            </motion.p>
          </div>
        </div>
      </div>
    </div>
  );
}
