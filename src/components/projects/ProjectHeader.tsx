import type { Project } from '@/types/project';

interface ProjectHeaderProps {
  project: Project;
  number: string;
}

const primary = 'rounded-full bg-brand px-5 py-3 text-[15px] font-medium text-on-brand transition-colors duration-200 hover:bg-brand-hover';
const secondary = 'rounded-full border border-brand px-5 py-3 text-[15px] font-medium transition-colors duration-200 hover:bg-brand hover:text-on-brand';

export function ProjectHeader({ project, number }: ProjectHeaderProps) {
  return (
    <header className="flex max-w-[860px] flex-col gap-[18px]">
      <span className="font-mono text-[13px] text-ink-3">
        {number} · {project.kind}
      </span>
      <h1 className="text-[clamp(38px,5vw,60px)] leading-[1.04] font-semibold tracking-[-0.035em]">{project.title}</h1>
      <p className="text-[clamp(17px,1.7vw,21px)] leading-[1.55] text-ink-2 [text-wrap:pretty]">{project.summary}</p>
      <div className="flex flex-wrap gap-[10px] pt-[6px]">
        {project.links.map((l, i) => (
          <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className={i === 0 ? primary : secondary}>
            {l.label} ↗
          </a>
        ))}
      </div>
    </header>
  );
}
