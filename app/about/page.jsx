import Link from 'next/link';
import AchievementDeck from '@/components/AchievementDeck';
import ExperienceRail from '@/components/ExperienceRail';
import MediaFrame from '@/components/MediaFrame';
import SplitWords from '@/components/SplitWords';
import { getAbout, getExperience, getSite } from '@/lib/content';
import { pageMetadata } from '@/lib/site-url';

export const metadata = pageMetadata({
  path: '/about',
  title: 'About',
  description: 'School and university, the work since, and the things outside it. Card by card, all of it editable.',
});

export default function AboutPage() {
  const site = getSite();
  const about = getAbout();
  const roles = getExperience();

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

      <div className="mt-16">
        <ExperienceRail roles={roles} />
      </div>

      <div className="mt-16">
        <AchievementDeck groups={about.groups} />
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
