import { pageMetadata } from '@/lib/site-url';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import MediaFrame from '@/components/MediaFrame';
import { getProject, getProjectSlugs } from '@/lib/content';

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    path: `/projects/${slug}`,
    title: project.title,
    description: project.summary,
  });
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <article className="pt-12">
      <Link href="/projects" className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent">
        ← all projects
      </Link>

      <header className="mt-10 max-w-3xl">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
          <span>{project.context || 'Project'}</span>
          {project.placeholder ? (
            <span className="border border-ink/15 px-1.5 py-0.5 text-[9px] text-ink/40">Placeholder</span>
          ) : null}
        </div>

        <h1 className="mt-6 text-[clamp(2rem,4.6vw,3.3rem)] font-medium leading-[1.05] tracking-[-0.04em]">
          {project.title}
        </h1>
        <p className="mt-5 text-[16px] leading-relaxed text-muted">{project.summary}</p>

        {project.tags?.length ? (
          <ul className="mt-7 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag} className="border border-ink/[0.12] px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink/50">
                {tag}
              </li>
            ))}
          </ul>
        ) : null}

        {project.link || project.pdf ? (
          <div className="mt-7 flex flex-wrap gap-8 text-[14px]">
            {project.link ? (
              <a href={project.link} target="_blank" rel="noreferrer" className="border-b border-ink pb-0.5 transition-colors hover:border-accent hover:text-accent">
                Visit the project ↗
              </a>
            ) : null}
            {project.pdf ? (
              <a href={project.pdf} target="_blank" rel="noreferrer" className="border-b border-ink pb-0.5 transition-colors hover:border-accent hover:text-accent">
                Open the PDF ↗
              </a>
            ) : null}
          </div>
        ) : null}
      </header>

      <div className="mt-12">
        <MediaFrame src={project.imageSrc} label={`${project.title} · screenshot`} />
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_240px]">
        <div
          className="prose prose-neutral max-w-none prose-headings:font-medium prose-headings:tracking-[-0.02em] prose-headings:text-ink prose-p:text-[15px] prose-p:leading-[1.75] prose-p:text-ink/70 prose-li:text-[15px] prose-li:text-ink/70 prose-strong:text-ink prose-a:text-accent prose-a:no-underline hover:prose-a:underline prose-code:text-accent prose-code:before:content-none prose-code:after:content-none prose-pre:bg-ink prose-pre:text-white prose-hr:border-ink/10 prose-blockquote:border-l-accent prose-blockquote:text-ink/60"
          dangerouslySetInnerHTML={{ __html: project.html }}
        />

        <aside className="border-t border-ink/[0.08] pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <p className="label">Details</p>
          <dl className="mt-4 space-y-4 text-[13px]">
            <div>
              <dt className="text-muted">Context</dt>
              <dd className="mt-0.5 text-ink">{project.context || 'Project'}</dd>
            </div>
            {project.tags?.length ? (
              <div>
                <dt className="text-muted">Tags</dt>
                <dd className="mt-0.5 text-ink">{project.tags.join(', ')}</dd>
              </div>
            ) : null}
          </dl>
        </aside>
      </div>

      {project.gallerySrc?.length ? (
        <section className="mt-14">
          <p className="label">Proof</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {project.gallerySrc.map((src) => (
              <MediaFrame key={src} src={src} ratio="aspect-[4/3]" label="Proof screenshot · 4:3" />
            ))}
          </div>
        </section>
      ) : null}

      <footer className="mt-16 flex items-center justify-between border-t border-ink/[0.08] pt-8 text-[13px]">
        <Link href="/projects" className="text-muted transition-colors hover:text-accent">
          ← All projects
        </Link>
        <Link href="/blog" className="text-muted transition-colors hover:text-accent">
          Newsletter →
        </Link>
      </footer>
    </article>
  );
}
