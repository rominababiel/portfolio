import { ROUTES } from '@/routes/paths';
import { Link } from 'react-router';
import type { Project } from '@/types/project';

interface ProjectRowProps {
  project: Project;
  number: string;
}

export function ProjectRow({ project, number }: ProjectRowProps) {
  return (
    <Link
      to={ROUTES.project(project.slug)}
      className="grid grid-cols-[48px_minmax(0,1fr)_32px] items-center gap-[clamp(12px,2.5vw,28px)] border-b border-line py-[26px] transition-[padding,background-color] duration-300 hover:bg-surface-2 hover:px-5"
    >
      <span className="font-mono text-[13px] text-ink-3">{number}</span>
      <span className="flex flex-wrap items-baseline gap-x-8 gap-y-2">
        <span className="flex-[1_1_260px] text-[24px] leading-[1.2] font-semibold tracking-[-0.5px]">{project.title}</span>
        <span className="flex flex-[1.4_1_340px] flex-col gap-[6px]">
          <span className="text-[16px] leading-[1.45] text-ink-2">{project.short}</span>
          <span className="font-mono text-[12px] text-ink-3">{project.stack}</span>
        </span>
      </span>
      <span aria-hidden="true" className="text-[22px]">
        →
      </span>
    </Link>
  );
}
