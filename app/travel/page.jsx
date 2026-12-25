import MediaFrame from '@/components/MediaFrame';
import Reveal from '@/components/Reveal';
import SectionLabel from '@/components/SectionLabel';
import SplitWords from '@/components/SplitWords';
import TiltCard from '@/components/TiltCard';
import TravelDeck from '@/components/TravelDeck';
import { getTravel } from '@/lib/content';
import { pageMetadata } from '@/lib/site-url';

export const metadata = pageMetadata({
  path: '/travel',
  title: 'Travel and inspiration',
  description: 'Places I have been and documented, and the films and ideas I keep coming back to.',
});

export default function TravelPage() {
  const { intro, introNote, trips, inspiration } = getTravel();

  return (
    <div className="pt-14 sm:pt-16">
      <header className="max-w-3xl">
        <p className="label">
          <span className="text-accent">.</span>travel
        </p>
        <h1 className="mt-6 text-[clamp(2.2rem,5vw,3.6rem)] font-medium leading-[1.03] tracking-[-0.04em]">
          <SplitWords text="Travel and inspiration." stagger={0.04} />
        </h1>
        <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink">{intro}</p>
        {introNote ? <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-muted">{introNote}</p> : null}
      </header>

      <div className="mt-12">
        <TravelDeck trips={trips} />
      </div>

      <section className="mt-16 border-t border-ink/[0.08] pt-14">
        <SectionLabel action={<span>{inspiration.length} {inspiration.length === 1 ? 'entry' : 'entries'}</span>}>
          inspiration
        </SectionLabel>

        <Reveal>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted">
            Films and ideas that keep showing up in how I think about the work.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {inspiration.map((item, index) => (
            <Reveal key={`${item.title}-${index}`} delay={index * 0.04}>
              <TiltCard className="h-full" max={4}>
                <article className="flex h-full flex-col border border-ink/[0.09] bg-white p-4 transition-colors duration-300 hover:border-accent/40">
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
            </Reveal>
          ))}
        </div>
      </section>

      <p className="mt-14 max-w-xl text-[12px] leading-relaxed text-muted">
        Trips, cover photos, video links and inspiration entries are all editable in the CMS. New entries go at the top
        of the deck when you add them above the others.
      </p>
    </div>
  );
}
