'use client';

import MediaFrame from '@/components/MediaFrame';
import TiltCard from '@/components/TiltCard';
import { useLightbox } from '@/components/Lightbox';

/**
 * An inspiration card that opens full size on tap or click. The card keeps its tilt on a desktop;
 * the viewer shows the same entry larger, with the link still there.
 */
export default function InspirationCard({ item }) {
  const { open } = useLightbox();

  function openCard() {
    open({
      src: item.posterSrc,
      title: item.title,
      meta: item.meta,
      note: item.note,
      link: item.link,
    });
  }

  function handleClick(event) {
    if (event.target.closest('a,button')) return;
    openCard();
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openCard();
    }
  }

  return (
    <TiltCard className="h-full" max={4}>
      <article
        role="button"
        tabIndex={0}
        aria-label={`Open ${item.title} full size`}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        className="flex h-full cursor-zoom-in flex-col border border-ink/[0.09] bg-white p-4 transition-colors duration-300 hover:border-accent/40"
      >
        <MediaFrame src={item.posterSrc} label="Poster · 3:4" ratio="aspect-[3/4]" />
        <div className="flex flex-1 flex-col px-1 pt-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-[18px] font-medium leading-snug tracking-[-0.02em]">{item.title}</h3>
            {item.placeholder ? (
              <span className="mt-0.5 shrink-0 border border-ink/15 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-ink/40">
                Sample
              </span>
            ) : null}
          </div>
          {item.meta ? (
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">{item.meta}</p>
          ) : null}
          <p className="mt-3 text-[13.5px] leading-relaxed text-muted">{item.note}</p>
          {item.link ? (
            <a
              href={item.link}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-4 inline-flex w-fit items-center gap-2 border-b border-ink pb-1 text-[13px] font-medium transition-colors hover:border-accent hover:text-accent"
            >
              Open
              <span aria-hidden>↗</span>
            </a>
          ) : null}
        </div>
      </article>
    </TiltCard>
  );
}
