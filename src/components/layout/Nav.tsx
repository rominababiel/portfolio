import { asset } from '@/utils/asset';
import { ROUTES } from '@/routes/paths';
import { Link } from 'react-router';
import { profile } from '@/content/profile';

const links = [
  { label: 'Proyectos', to: ROUTES.projects },
  { label: 'Sobre mí', to: ROUTES.about },
  { label: 'Stack', to: ROUTES.stack },
  { label: 'Contacto', to: ROUTES.contact },
];

export function Nav() {
  return (
    <nav
      aria-label="Principal"
      className="sticky top-0 z-10 border-b border-line bg-surface/90 backdrop-blur-[10px]"
    >
      <div className="container-rb flex flex-wrap items-center justify-between gap-4 py-[18px]">
        <Link to={ROUTES.home} className="text-[18px] font-semibold">
          {profile.name}
        </Link>
        <div className="flex flex-wrap gap-[clamp(14px,2.5vw,32px)] text-[15px] text-ink-3">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="transition-colors duration-200 hover:text-ink">
              {l.label}
            </Link>
          ))}
        </div>
        <a
          href={asset(profile.cvPath)}
          download={profile.cvFileName}
          className="rounded-full bg-brand px-[18px] py-[10px] text-[14px] text-on-brand transition-colors duration-200 hover:bg-brand-hover"
        >
          Descargar CV
        </a>
      </div>
    </nav>
  );
}
