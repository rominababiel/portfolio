import { asset } from '@/utils/asset';
import { ROUTES } from '@/routes/paths';
import { Link, useParams } from 'react-router';
import { MetricGrid } from '@/components/projects/MetricGrid';
import { ProjectHeader } from '@/components/projects/ProjectHeader';
import { PromptCard } from '@/components/projects/PromptCard';
import { Seo } from '@/components/layout/Seo';
import { TagList } from '@/components/projects/TagList';
import { projectNumber, projects } from '@/content/projects';
import { NotFoundPage } from './NotFoundPage';

const h2 = 'text-[26px] font-semibold tracking-[-0.6px]';

export function ProjectPage() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return <NotFoundPage />;

  const project = projects[index];
  const n = projects.length;
  const prev = projects[(index - 1 + n) % n];
  const next = projects[(index + 1) % n];

  return (
    <main
      key={project.slug}
      className="container-rb flex animate-rb-in flex-col gap-[clamp(32px,4vw,48px)] pt-[clamp(28px,4vw,48px)] pb-[clamp(56px,8vw,96px)]"
    >
      <Seo title={`${project.title} · Romina Babiel`} description={project.short} />
      <Link
        to={ROUTES.projects}
        className="flex gap-2 self-start text-[15px] text-ink-3 transition-[gap,color] duration-[250ms] hover:gap-[14px] hover:text-ink"
      >
        <span aria-hidden="true">←</span>Todos los proyectos
      </Link>

      <ProjectHeader project={project} number={projectNumber(index)} />

      <div className="overflow-hidden rounded-[18px] border border-line bg-surface-3">
        <img
          src={asset(project.image.src)}
          alt={project.image.alt}
          loading="lazy"
          width={1600}
          height={900}
          className="aspect-video max-h-[620px] w-full object-cover object-top"
        />
      </div>

      {project.prompt && <PromptCard prompt={project.prompt} />}

      <MetricGrid metrics={project.metrics} />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-[clamp(32px,5vw,64px)]">
        <div className="flex flex-col gap-4">
          <h2 className={h2}>El problema</h2>
          <p className="text-[18px] leading-[1.6] text-ink-2 [text-wrap:pretty]">{project.problem}</p>
          <h2 className={`${h2} mt-4`}>Stack</h2>
          <TagList tags={project.tags} />
        </div>
        <div className="flex flex-col gap-4">
          <h2 className={h2}>Qué construí</h2>
          <ol>
            {project.points.map((t, i) => (
              <li key={t} className="grid grid-cols-[28px_minmax(0,1fr)] gap-[10px] border-b border-line py-[14px]">
                <span className="pt-[3px] font-mono text-[13px] text-accent">{projectNumber(i)}</span>
                <span className="text-[17px] leading-[1.55] text-ink [text-wrap:pretty]">{t}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <nav aria-label="Otros proyectos" className="flex flex-wrap justify-between gap-4 border-t border-line pt-6">
        <Link
          to={ROUTES.project(prev.slug)}
          className="flex flex-col gap-1 text-left transition-transform duration-300 hover:-translate-x-1"
        >
          <span className="text-[14px] text-ink-3">← Anterior</span>
          <span className="text-[20px] font-semibold">{prev.title}</span>
        </Link>
        <Link
          to={ROUTES.project(next.slug)}
          className="flex flex-col items-end gap-1 text-right transition-transform duration-300 hover:translate-x-1"
        >
          <span className="text-[14px] text-ink-3">Siguiente →</span>
          <span className="text-[20px] font-semibold">{next.title}</span>
        </Link>
      </nav>
    </main>
  );
}
