import Link from 'next/link';
import MediaFrame from '@/components/MediaFrame';
import SectionLabel from '@/components/SectionLabel';
import SplitWords from '@/components/SplitWords';
import TiltCard from '@/components/TiltCard';
import { Stagger, StaggerItem } from '@/components/Stagger';
import { getAbout, getSite } from '@/lib/content';
import { pageMetadata } from '@/lib/site-url';

export const metadata = pageMetadata({
  path: '/about',
  title: 'About',
  description: 'School and university, the work since, and the things outside it. Card by card, all of it editable.',
});

export default function AboutPage() {
  const site = getSite();
  const about = getAbout();

  return (
    <div className="pt-14 sm:pt-16">
      <header className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
        <div>
          <p className="label">
            <span className="text-accent">.</span>about
          </p>
          <h1 className="mt-6 max-w-[22ch] text-[clamp(2.2rem,5vw,3.6rem)] font-medium leading-[1.03] tracking-[-0.04em]">
            <SplitWords text="The longer version, in cards." />
          </h1>
          {about.intro ? (
            <div className="mt-6 max-w-xl space-y-4">
              {String(about.intro)
                .split(/\n\s*\n/)
                .map((paragraph) => (
                  <p key={paragraph} className="text-[15px] leading-relaxed text-muted">
                    {paragraph}
                  </p>
                ))}
            </div>
          ) : null}
        </div>

        <figure>
          <MediaFrame src={site.portraitSrc} label="Portrait · 4:5" ratio="aspect-[4/5]" />
          <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            {site.portrait_caption}
          </figcaption>
        </figure>
      </header>

      <div className="mt-20 space-y-20">
        {about.groups.map((group) => (
          <section key={group.title}>
            <SectionLabel
              action={<span className="font-mono text-[10px] uppercase tracking-[0.14em]">{group.items.length} {group.items.length === 1 ? "card" : "cards"}</span>}
            >
              {group.title}
            </SectionLabel>

            <div className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-2">
              {group.kicker ? (
                <p className="text-[13px] uppercase tracking-[0.12em] text-ink/40">{group.kicker}</p>
              ) : null}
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

      <div className="mt-20 border-t border-ink/[0.08] pt-10">
        <p className="max-w-xl text-[13px] leading-relaxed text-muted">
          Every card here is a CMS entry: title, one line, and a picture you upload. Add as many as you want, in any
          order.
        </p>
        <Link
          href="/projects"
          className="mt-6 inline-flex items-center gap-2 border-b border-ink pb-1 text-[14px] font-medium transition-colors hover:border-accent hover:text-accent"
        >
          See the work
          <span aria-hidden>→</span>
        </Link>
      </div>
    </div>
  );
}
