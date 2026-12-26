export default function MediaFrame({ src, label = 'Image', className = '', ratio = 'aspect-[16/9]', fit = 'cover' }) {
  if (src) {
    return (
      <div className={`overflow-hidden bg-ink/[0.03] ${ratio} ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt=""
          loading="lazy"
          className={`h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'}`}
        />
      </div>
    );
  }

  return (
    <div className={`relative flex items-center justify-center border border-dashed border-ink/15 bg-ink/[0.02] ${ratio} ${className}`}>
      <span aria-hidden className="absolute left-3 top-3 h-1.5 w-1.5 bg-accent" />
      <div className="px-6 text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/35">{label}</p>
        <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/20">Add in CMS</p>
      </div>
    </div>
  );
}
