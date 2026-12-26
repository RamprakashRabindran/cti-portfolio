import InspirationCard from '@/components/InspirationCard';
import Reveal from '@/components/Reveal';
import SectionLabel from '@/components/SectionLabel';
import SplitWords from '@/components/SplitWords';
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
              <InspirationCard item={item} />
            </Reveal>
          ))}
        </div>
      </section>

    </div>
  );
}
