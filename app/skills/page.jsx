import Reveal from '@/components/Reveal';
import SectionLabel from '@/components/SectionLabel';
import SkillTile from '@/components/SkillTile';
import SplitWords from '@/components/SplitWords';
import { Stagger, StaggerItem } from '@/components/Stagger';
import { getCertifications, getSkills } from '@/lib/content';
import { pageMetadata } from '@/lib/site-url';

export const metadata = pageMetadata({
  path: '/skills',
  title: 'Skills',
  description:
    'Threat intelligence practice, vulnerability and exposure work, the platforms and tooling behind it, and the certifications on file.',
});

export default function SkillsPage() {
  const groups = getSkills();
  const certifications = getCertifications();
  const total = groups.reduce((sum, group) => sum + group.skills.length, 0);

  return (
    <div className="pt-14 sm:pt-16">
      <header className="max-w-3xl">
        <p className="label">
          <span className="text-accent">.</span>skills
        </p>
        <h1 className="mt-6 text-[clamp(2.2rem,5vw,3.6rem)] font-medium leading-[1.03] tracking-[-0.04em]">
          <SplitWords text="What I actually work with." />
        </h1>
        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted">
          {total} skills across intelligence practice, exposure and vulnerability work, the platforms behind it, and
          the engineering and design habits that came before. Nothing here is on the list to fill it out.
        </p>
      </header>

      <div className="mt-16 space-y-14">
        {groups.map((group, groupIndex) => (
          <section key={group.name}>
            <div className="flex items-baseline gap-4 border-b border-ink/[0.08] pb-4">
              <span className="font-mono text-[10px] tracking-[0.16em] text-accent">
                {String(groupIndex + 1).padStart(2, '0')}
              </span>
              <h2 className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink">{group.name}</h2>
              <span className="flex-1" />
              <span className="font-mono text-[10px] text-muted">{group.skills.length}</span>
            </div>

            <Stagger className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" gap={0.05}>
              {group.skills.map((skill) => (
                <StaggerItem key={`${group.name}-${skill.label}`} y={14}>
                  <SkillTile skill={skill} />
                </StaggerItem>
              ))}
            </Stagger>
          </section>
        ))}
      </div>

      <section id="certifications" className="mt-20">
        <SectionLabel
          action={
            <span className="font-mono text-[10px] uppercase tracking-[0.14em]">
              {certifications.length} certificates
            </span>
          }
        >
          certifications
        </SectionLabel>

        <div>
          {certifications.map((item) => {
            return (
              <Reveal key={`${item.name}-${item.status}`} y={12}>
                <div className="grid gap-2 border-b border-ink/[0.08] py-5 sm:grid-cols-[56px_minmax(0,1fr)_auto] sm:items-baseline sm:gap-8">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">{item.year}</span>

                  <div className="min-w-0">
                    <p className="text-[15px] font-medium leading-snug tracking-[-0.01em]">{item.name}</p>
                    <p className="mt-1 text-[13px] leading-relaxed text-muted">
                      {item.issuer}
                      {item.note ? <span className="text-ink/35"> · {item.note}</span> : null}
                    </p>
                  </div>

                  <span className="justify-self-start border border-ink/15 px-2 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink/45 sm:justify-self-end">
                    {item.status}
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-8 max-w-xl text-[12px] leading-relaxed text-muted">
          Every line above was read off the certificate itself: name, issuer and the completion date printed on it.
          The Cisco courses were delivered through Curtin University.
        </p>
      </section>

      <p className="mt-14 max-w-xl text-[11px] leading-relaxed text-muted">
        Tool marks come from Simple Icons (CC0). Every logo can be swapped or uploaded from the CMS, and the order of
        this page is the order of the list in the CMS.
      </p>
    </div>
  );
}
