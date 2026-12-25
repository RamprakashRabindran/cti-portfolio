import Logo, { hasLogo, Wordmark } from '@/components/Logo';

export default function SkillTile({ skill }) {
  return (
    <div className="group flex items-center gap-4 border border-ink/[0.09] bg-white p-4 transition duration-300 ease-smooth hover:-translate-y-0.5 hover:border-accent/50">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-ink/[0.08] bg-white text-ink/55 transition-colors duration-300 group-hover:border-accent/40 group-hover:text-accent">
        {skill.custom_logo ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={skill.custom_logo} alt="" className="h-6 w-6 object-contain" />
        ) : hasLogo(skill.logo) ? (
          <Logo slug={skill.logo} className="h-[22px] w-[22px]" />
        ) : (
          <Wordmark label={skill.label} abbr={skill.abbr} />
        )}
      </div>
      <div className="min-w-0">
        <p className="truncate text-[14px] font-medium text-ink">{skill.label}</p>
        {skill.note ? <p className="mt-0.5 truncate text-[12px] text-muted">{skill.note}</p> : null}
      </div>
    </div>
  );
}
