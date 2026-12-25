export default function Footer({ site }) {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-ink/[0.08]">
      <div className="mx-auto w-full max-w-content px-6 py-12 sm:px-8">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-[15px] font-medium tracking-[-0.01em]">{site.name}</p>
            <p className="mt-1 text-[14px] text-muted">
              {site.role} · {site.location}
            </p>
            <p className="mt-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-live">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-live" />
              {site.availability}
            </p>
          </div>

          <div className="flex flex-col gap-2 text-[14px] sm:items-end">
            <a className="text-muted transition-colors hover:text-accent" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            {site.linkedin ? (
              <a
                className="text-muted transition-colors hover:text-accent"
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
            ) : null}
            {site.github ? (
              <a
                className="text-muted transition-colors hover:text-accent"
                href={site.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
            ) : null}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-ink/[0.08] pt-6 text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.name}</p>
          <p className="font-mono uppercase tracking-[0.14em]">{site.footer_note}</p>
        </div>
      </div>
    </footer>
  );
}
