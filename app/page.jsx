import Link from 'next/link';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Reveal from '@/components/Reveal';
import SectionLabel from '@/components/SectionLabel';
import ProjectRow from '@/components/ProjectRow';
import PostRow from '@/components/PostRow';
import MediaFrame from '@/components/MediaFrame';
import { Stagger, StaggerItem } from '@/components/Stagger';
import { getSite, getProjects, getPosts } from '@/lib/content';

export default function HomePage() {
  const site = getSite();
  const projects = getProjects().slice(0, 3);
  const posts = getPosts().slice(0, 3);
  const about = Array.isArray(site.about) ? site.about : [];

  return (
    <>
      <Hero site={site} />

      <div className="mt-14">
        <Marquee />
      </div>

      <section className="pt-16">
        <SectionLabel
          action={
            <Link href="/projects" className="transition-colors hover:text-ink">
              All projects →
            </Link>
          }
        >
          my contribution
        </SectionLabel>

        <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-muted">
          Three of the six. Each entry says what the problem was, what I built, and whether it worked.
        </p>

        <Stagger gap={0.09}>
          {projects.map((project) => (
            <StaggerItem key={project.slug} y={18}>
              <ProjectRow project={project} />
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section id="about" className="pt-20">
        <SectionLabel>about</SectionLabel>

        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-20">
          <Reveal>
            <div>
              <Link
                href="/about"
                className="mb-8 inline-flex items-center gap-2 border-b border-ink pb-1 text-[13px] font-medium transition-colors hover:border-accent hover:text-accent"
              >
                More about me, card by card
                <span aria-hidden>→</span>
              </Link>
              {about[0] ? (
                <p className="max-w-2xl text-[22px] leading-[1.42] tracking-[-0.02em] text-ink sm:text-[26px]">
                  {about[0]}
                </p>
              ) : null}
              {about.slice(1).map((paragraph) => (
                <p key={paragraph} className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}

            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <figure>
              <MediaFrame src={site.portraitSrc} label="Portrait · 4:5" ratio="aspect-[4/5]" />
              <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                {site.portrait_caption}
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <Reveal delay={0.05}>
          <dl className="mt-14 grid grid-cols-2 gap-px border border-ink/[0.09] bg-ink/[0.09] sm:grid-cols-4">
            {(site.facts || []).map((fact) => (
              <div key={fact.label} className="bg-white p-5">
                <dt className="label">{fact.label}</dt>
                <dd className="mt-2 text-[13px] leading-snug text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <section className="pt-20">
        <SectionLabel
          action={
            <Link href="/blog" className="transition-colors hover:text-ink">
              All newsletters →
            </Link>
          }
        >
          latest newsletter
        </SectionLabel>
        <Stagger gap={0.08}>
          {posts.map((post) => (
            <StaggerItem key={post.slug} y={16}>
              <PostRow post={post} />
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="pt-20">
        <Reveal>
          <div className="border-t border-ink/[0.08] pt-12">
            <p className="label">contact</p>
            <h2 className="mt-6 max-w-3xl text-[clamp(1.75rem,3.8vw,2.9rem)] font-medium leading-[1.1] tracking-[-0.035em]">
              Hiring for threat intelligence in Europe, Australia or Singapore? Let&apos;s talk.
            </h2>
            <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-4">
              <a
                href={`mailto:${site.email}`}
                className="group inline-flex items-center gap-3 border-b border-ink pb-1 text-[16px] font-medium transition-colors hover:border-accent hover:text-accent"
              >
                {site.email}
                <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
              {site.linkedin ? (
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[15px] text-muted transition-colors hover:text-accent"
                >
                  LinkedIn ↗
                </a>
              ) : null}
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
