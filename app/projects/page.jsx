import ProjectExplorer from '@/components/ProjectExplorer';
import { getProjects } from '@/lib/content';
import { pageMetadata } from '@/lib/site-url';

export const metadata = pageMetadata({
  path: '/projects',
  title: 'Projects',
  description: 'Advisory automation, IOC packaging, client advisory validation and the daily briefs behind them.',
});

export default function ProjectsPage() {
  const projects = getProjects();

  return (
    <div className="pt-14 sm:pt-16">
      <header className="max-w-3xl">
        <p className="label">
          <span className="text-accent">.</span>projects
        </p>
        <h1 className="mt-6 text-[clamp(2.2rem,5vw,3.6rem)] font-medium leading-[1.03] tracking-[-0.04em]">
          Work that reaches clients.
        </h1>
        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted">
          Advisory pipelines, IOC packaging, client validation, and the daily briefs that feed them. Each entry is a
          short account of the problem, what I built, and what changed. No screenshots of dashboards I did not build.
        </p>
      </header>

      <div className="mt-14">
        <ProjectExplorer projects={projects} />
      </div>
    </div>
  );
}
