import { Outlet } from 'react-router';
import { Footer } from './Footer';
import { Nav } from './Nav';
import { ScrollManager } from './ScrollManager';

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col font-sans">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-on-brand"
      >
        Saltar al contenido
      </a>
      <ScrollManager />
      <Nav />
      <div id="contenido" className="flex flex-1 flex-col">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}
