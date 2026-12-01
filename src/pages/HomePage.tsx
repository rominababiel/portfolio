import { asset } from '@/utils/asset';
import { ROUTES } from '@/routes/paths';
import { Link } from 'react-router';
import { ProjectRow } from '@/components/projects/ProjectRow';
import { Seo } from '@/components/layout/Seo';
import { profile } from '@/content/profile';
import { projectNumber, projects } from '@/content/projects';

const h2 = 'text-[36px] font-semibold tracking-[-1px]';

export function HomePage() {
  return (
    <>
      <Seo
        title="Romina Babiel · Desarrolladora Full Stack"
        description="Portfolio de Romina Babiel, desarrolladora Full Stack: React, TypeScript, Node.js, PostgreSQL, AWS e integraciones con modelos de lenguaje."
      />
      <main className="container-rb">
        <section className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] items-center gap-[clamp(32px,5vw,56px)] pt-[clamp(40px,6vw,72px)] pb-[clamp(56px,8vw,96px)]">
          <div className="flex flex-col gap-7">
            <span className="flex items-center gap-[10px] text-[15px] text-ink-3">
              {profile.available && <span aria-hidden="true" className="h-2 w-2 flex-none rounded-full bg-success" />}
              {profile.available ? 'Disponible · ' : ''}
              {profile.location} · {profile.modality}
            </span>
            <h1 className="text-[clamp(42px,5.6vw,66px)] leading-[1.04] font-semibold tracking-[-0.036em] [text-wrap:balance]">
              {profile.headline}
            </h1>
            <p className="max-w-[560px] text-[clamp(17px,1.6vw,20px)] leading-[1.55] text-ink-3 [text-wrap:pretty]">
              {profile.subheadline}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to={ROUTES.projects}
                className="flex gap-[10px] rounded-full bg-brand px-[22px] py-[14px] font-medium text-on-brand transition-[gap] duration-[250ms] hover:gap-4"
              >
                Ver proyectos <span aria-hidden="true">→</span>
              </Link>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-brand px-[22px] py-[14px] font-medium transition-colors duration-200 hover:bg-brand hover:text-on-brand"
              >
                GitHub
              </a>
            </div>
          </div>
          <div className="aspect-[4/5] max-h-[640px] overflow-hidden rounded-[20px] bg-surface-3">
            <img
              src={asset('/images/hero/romina-1200.webp')}
              srcSet={`${asset('/images/hero/romina-600.webp')} 600w, ${asset('/images/hero/romina-1200.webp')} 1200w`}
              sizes="(min-width: 1024px) 560px, 100vw"
              alt="Romina Babiel"
              width={1200}
              height={1500}
              className="h-full w-full object-cover object-[50%_20%] transition-transform duration-[800ms] ease-out-soft hover:scale-[1.04]"
            />
          </div>
        </section>

        <section id="proyectos" className="flex scroll-mt-20 flex-col pb-[clamp(56px,8vw,96px)]">
          <div className="flex items-baseline justify-between border-b border-brand pb-[18px]">
            <h2 className={h2}>Proyectos</h2>
            <span className="font-mono text-[13px] text-ink-3">{projectNumber(projects.length - 1)}</span>
          </div>
          {projects.map((p, i) => (
            <ProjectRow key={p.slug} project={p} number={projectNumber(i)} />
          ))}
        </section>
      </main>

      <section id="sobre-mi" className="scroll-mt-[60px] bg-brand text-on-brand">
        <div className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))]">
          <div className="flex flex-col gap-5 px-[clamp(20px,4vw,48px)] py-[clamp(48px,6vw,72px)]">
            <h2 className={h2}>Sobre mí</h2>
            <p className="text-[19px] leading-[1.6] text-on-brand-2 [text-wrap:pretty]">{profile.about}</p>
            <p className="text-[16px] leading-[1.6] text-on-brand-3">{profile.education}</p>
          </div>
          <div
            id="stack"
            className="flex scroll-mt-[60px] flex-col gap-[22px] border-white/15 px-[clamp(20px,4vw,48px)] py-[clamp(48px,6vw,72px)] md:border-l"
          >
            <h2 className={h2}>Stack</h2>
            <dl>
              {profile.stack.map((g) => (
                <div
                  key={g.group}
                  className="grid grid-cols-[130px_minmax(0,1fr)] gap-4 border-b border-white/[0.12] py-[14px] first:pt-0"
                >
                  <dt className="pt-[3px] font-mono text-[13px] text-on-brand-3">{g.group}</dt>
                  <dd className="text-[17px] leading-[1.5]">{g.items.join(' · ')}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
