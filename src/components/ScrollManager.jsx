import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

// Client-side navigation does not scroll on its own: go to the hash target if
// there is one, otherwise to the top. After a navigation, focus moves with it
// so keyboard and screen-reader users continue from the new position. On the
// first load focus is left alone, so the first Tab still reaches the skip link.
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const initialKey = useRef(key);
  const navigated = useRef(false);

  useEffect(() => {
    if (key !== initialKey.current) navigated.current = true;
    const firstLoad = !navigated.current;

    const id = hash ? decodeURIComponent(hash.slice(1)) : '';
    const target = id && id !== 'top' ? document.getElementById(id) : null;

    if (target) {
      target.scrollIntoView({ block: 'start' });
      if (firstLoad) return;
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      return;
    }

    if (firstLoad) return;
    window.scrollTo({ top: 0 });
    if (!hash) document.getElementById('main')?.focus({ preventScroll: true });
  }, [pathname, hash, key]);

  return null;
}
