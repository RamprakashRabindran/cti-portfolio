import Link from 'next/link';
import MediaFrame from '@/components/MediaFrame';
import TiltCard from '@/components/TiltCard';

export default function ProjectRow({ project, showMedia = true }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block border-b border-ink/[0.08] py-9 transition-colors duration-300 hover:bg-accent/[0.03] sm:py-11"
    >
      <div className="grid gap-7 sm:grid-cols-[minmax(0,1fr)_320px] sm:items-start sm:gap-10 lg:grid-cols-[minmax(0,1fr)_400px]">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            <span>{project.context || 'Project'}</span>
            <span aria-hidden className="h-px w-6 bg-ink/15" />
            <span>{project.tags?.slice(0, 3).join(' · ')}</span>
            {project.placeholder ? (
              <span className="border border-ink/15 px-1.5 py-0.5 text-[9px] tracking-[0.12em] text-ink/40">
                Placeholder
              </span>
            ) : null}
          </div>

          <h3 className="mt-5 text-[25px] font-medium leading-[1.12] tracking-[-0.03em] transition-colors duration-300 group-hover:text-accent sm:text-[32px]">
            {project.title}
          </h3>
          <p className="mt-3 max-w-lg text-[14.5px] leading-relaxed text-muted">{project.summary}</p>

          <span className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/45 transition-colors duration-300 group-hover:text-accent">
            Read the write-up
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </span>
        </div>

        <div className="flex items-start justify-end">
          {showMedia ? (
            <TiltCard className="w-full overflow-hidden">
              <MediaFrame
                src={project.imageSrc}
                label="Screenshot · 16:9"
                className="transition-transform duration-700 ease-smooth group-hover:scale-[1.015]"
              />
            </TiltCard>
          ) : (
            <span
              aria-hidden
              className="text-[22px] leading-none text-ink/20 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
            >
              ↗
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
