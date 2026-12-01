import { asset } from '@/utils/asset';
import { profile } from '@/content/profile';
import { ContactForm } from '@/components/contact/ContactForm';

export function Footer() {
  return (
    <footer id="contacto" className="container-rb scroll-mt-[60px] py-[clamp(56px,7vw,80px)]">
      <div className="grid gap-x-[clamp(32px,5vw,64px)] gap-y-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div className="flex flex-col gap-4">
          <span className="text-[16px] text-ink-3">¿Buscás sumar a alguien al equipo?</span>
          <h2 className="text-[clamp(30px,4vw,44px)] leading-[1.08] font-semibold tracking-[-0.035em] [text-wrap:balance]">
            Contame en qué estás trabajando.
          </h2>
          <p className="max-w-[420px] text-[16px] leading-[1.55] text-ink-3">
            Si tenés una búsqueda o un proyecto en el que pueda sumar, escribime por acá o por LinkedIn.
          </p>
          <div className="mt-2 flex gap-6 text-[16px]">
            <a href={profile.github} target="_blank" rel="noreferrer" className="transition-colors duration-200 hover:text-accent">
              GitHub ↗
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="transition-colors duration-200 hover:text-accent">
              LinkedIn ↗
            </a>
            <a href={asset(profile.cvPath)} download={profile.cvFileName} className="transition-colors duration-200 hover:text-accent">
              CV ↓
            </a>
          </div>
        </div>
        <ContactForm />
      </div>
    </footer>
  );
}
