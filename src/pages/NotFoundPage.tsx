import { ROUTES } from '@/routes/paths';
import { Link } from 'react-router';
import { Seo } from '@/components/layout/Seo';

export function NotFoundPage() {
  return (
    <main className="container-rb flex flex-col gap-6 py-[clamp(56px,8vw,96px)]">
      <Seo title="Página no encontrada · Romina Babiel" description="La página que buscás no existe." />
      <span className="font-mono text-[13px] text-ink-3">404</span>
      <h1 className="text-[clamp(38px,5vw,60px)] leading-[1.04] font-semibold tracking-[-0.035em]">Página no encontrada</h1>
      <p className="text-[18px] text-ink-2">La dirección no existe o cambió de lugar.</p>
      <Link
        to={ROUTES.home}
        className="self-start rounded-full bg-brand px-[22px] py-[14px] font-medium text-on-brand transition-colors duration-200 hover:bg-brand-hover"
      >
        Volver al inicio
      </Link>
    </main>
  );
}
