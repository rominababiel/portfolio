import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';

const NAV_OFFSET = 64;

function scrollToHash(hash: string) {
  const id = decodeURIComponent(hash.slice(1));
  const el = id ? document.getElementById(id) : null;
  if (!el) return false;
  const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
  window.scrollTo({ top, behavior: 'smooth' });
  return true;
}

export function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const lastPathname = useRef(pathname);

  useEffect(() => {
    const pathChanged = lastPathname.current !== pathname;
    lastPathname.current = pathname;

    const timer = window.setTimeout(() => {
      if (hash) {
        if (!scrollToHash(hash)) window.scrollTo({ top: 0 });
      } else {
        window.scrollTo({ top: 0 });
      }
      if (pathChanged) {
        const h1 = document.querySelector<HTMLHeadingElement>('main h1');
        if (h1) {
          h1.tabIndex = -1;
          h1.classList.add('focus-quiet');
          h1.focus({ preventScroll: true });
        }
      }
    }, 30);

    return () => window.clearTimeout(timer);
  }, [pathname, hash, key]);

  return null;
}
