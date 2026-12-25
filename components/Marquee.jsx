const items = [
  'Vulnerability advisories',
  'Threat and actor reporting',
  'IOC enrichment',
  'ATT&CK mapping',
  'Client advisory validation',
  'Asia-Pacific coverage',
];

export default function Marquee() {
  const line = [...items, ...items];

  return (
    <div className="relative overflow-hidden border-y border-ink/[0.08] py-4 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap">
        {line.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center gap-8 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            {item}
            <span className="h-1 w-1 rounded-full bg-accent" />
          </span>
        ))}
      </div>
    </div>
  );
}
