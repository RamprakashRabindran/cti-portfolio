'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const LightboxContext = createContext({ open: () => {} });

export function useLightbox() {
  return useContext(LightboxContext);
}

const EASE = [0.22, 1, 0.36, 1];

/**
 * One full-size viewer for the whole site. A picture or a card hands it an image (or a set),
 * and it opens above the page: tap or click to close, Escape on a desktop, arrows to move
 * between pictures. Nothing renders until it is opened, so the page stays light.
 */
export function LightboxProvider({ children }) {
  const reduce = useReducedMotion();
  const [view, setView] = useState(null);
  const [index, setIndex] = useState(0);

  const open = useCallback((next) => {
    if (!next) return;
    const images = next.images && next.images.length
      ? next.images.filter((item) => item && item.src)
      : next.src
        ? [{ src: next.src, alt: next.alt || '' }]
        : [];
    setView({ ...next, images });
    setIndex(Math.max(0, Math.min(next.index || 0, Math.max(images.length - 1, 0))));
  }, []);

  const close = useCallback(() => setView(null), []);

  const count = view && view.images ? view.images.length : 0;

  const step = useCallback(
    (delta) => {
      setIndex((current) => (count ? (current + delta + count) % count : 0));
    },
    [count]
  );

  useEffect(() => {
    if (!view) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') close();
      else if (event.key === 'ArrowRight') step(1);
      else if (event.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [view, close, step]);

  const value = useMemo(() => ({ open }), [open]);

  const image = count ? view.images[index] : null;
  const caption = view && view.caption ? view.caption : '';
  const counter = count > 1 ? `${String(index + 1).padStart(2, '0')} / ${String(count).padStart(2, '0')}` : '';

  return (
    <LightboxContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {view ? (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={image && image.alt ? image.alt : 'Enlarged view'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.22, ease: EASE }}
            className="fixed inset-0 z-[90] flex items-center justify-center px-4 py-8 sm:px-8"
          >
            <button
              type="button"
              aria-label="Close"
              onClick={close}
              style={{ backgroundColor: 'rgba(12, 12, 12, 0.86)' }}
              className="absolute inset-0 h-full w-full cursor-zoom-out backdrop-blur-[3px]"
            />

            <motion.div
              initial={{ opacity: 0, scale: reduce ? 1 : 0.965, y: reduce ? 0 : 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: reduce ? 1 : 0.985 }}
              transition={{ duration: reduce ? 0 : 0.28, ease: EASE }}
              className="relative z-10 flex max-h-full w-full max-w-[min(92vw,1100px)] flex-col items-center overflow-y-auto"
            >
              {image ? (
                <figure className="flex max-h-full flex-col items-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image.src}
                    alt={image.alt || ''}
                    className={`w-auto max-w-full bg-white object-contain shadow-[0_50px_140px_-50px_rgba(0,0,0,0.7)] ${
                      view.title ? 'max-h-[62vh]' : 'max-h-[80vh]'
                    }`}
                  />
                  {view.title ? (
                    <figcaption className="mt-5 max-w-[52ch] text-center">
                      {view.meta ? (
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">{view.meta}</p>
                      ) : null}
                      <p className="mt-2 text-[clamp(1.2rem,2.6vw,1.6rem)] font-medium leading-tight tracking-[-0.03em] text-white">
                        {view.title}
                      </p>
                      {view.note ? (
                        <p className="mt-3 text-[13.5px] leading-relaxed text-white/60">{view.note}</p>
                      ) : null}
                    </figcaption>
                  ) : null}
                  {caption || counter ? (
                    <figcaption className="mt-4 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-white/65">
                      {caption ? <span>{caption}</span> : null}
                      {counter ? <span className="text-white/40">{counter}</span> : null}
                    </figcaption>
                  ) : null}
                </figure>
              ) : (
                <article className="w-full max-w-[560px] overflow-y-auto bg-white p-6 text-left shadow-[0_50px_140px_-50px_rgba(0,0,0,0.7)] sm:p-9">
                  {view.src ? (
                    <div className="mb-6 flex max-h-[42vh] items-center justify-center bg-ink/[0.03]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={view.src} alt="" className="max-h-[42vh] w-auto max-w-full object-contain" />
                    </div>
                  ) : null}
                  {view.meta ? (
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">{view.meta}</p>
                  ) : null}
                  <h2 className="mt-2 text-[clamp(1.5rem,3.6vw,2.1rem)] font-medium leading-[1.05] tracking-[-0.035em]">
                    {view.title}
                  </h2>
                  {view.note ? <p className="mt-4 text-[15px] leading-relaxed text-muted">{view.note}</p> : null}
                  {view.link ? (
                    <a
                      href={view.link}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="mt-6 inline-flex w-fit items-center gap-2 border-b border-ink pb-1 text-[13px] font-medium transition-colors hover:border-accent hover:text-accent"
                    >
                      Open
                      <span aria-hidden>↗</span>
                    </a>
                  ) : null}
                </article>
              )}

              {count > 1 ? (
                <>
                  <button
                    type="button"
                    aria-label="Previous picture"
                    onClick={() => step(-1)}
                    className="absolute -left-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-ink/40 text-white/80 transition-colors hover:bg-ink/70 hover:text-white sm:-left-14"
                  >
                    <span aria-hidden className="text-[15px] leading-none">‹</span>
                  </button>
                  <button
                    type="button"
                    aria-label="Next picture"
                    onClick={() => step(1)}
                    className="absolute -right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-ink/40 text-white/80 transition-colors hover:bg-ink/70 hover:text-white sm:-right-14"
                  >
                    <span aria-hidden className="text-[15px] leading-none">›</span>
                  </button>
                </>
              ) : null}
            </motion.div>

            <button
              type="button"
              aria-label="Close"
              onClick={close}
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink shadow-lg transition-transform duration-200 hover:scale-105 sm:right-8 sm:top-8"
            >
              <span aria-hidden className="text-[15px] leading-none">✕</span>
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </LightboxContext.Provider>
  );
}
