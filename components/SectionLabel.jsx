export default function SectionLabel({ children, action }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-ink/[0.08] pb-4">
      <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink">
        <span className="text-accent">.</span>
        {children}
      </h2>
      {action ? <div className="text-[12px] text-muted">{action}</div> : null}
    </div>
  );
}
