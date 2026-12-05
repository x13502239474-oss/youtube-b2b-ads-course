import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

const scrollPositions = new Map<string, number>();

/**
 * Preserves window scroll positions per route key when navigating back/forward
 * (works seamlessly with browser Back button and iPhone native edge-swipe gesture).
 */
export function useScrollRestoration() {
  const location = useLocation();
  const navType = useNavigationType();
  const routeKey = `${location.pathname}${location.search}`;
  const currentKeyRef = useRef(routeKey);

  useEffect(() => {
    const prevKey = currentKeyRef.current;
    if (prevKey !== routeKey) {
      currentKeyRef.current = routeKey;
    }

    const handleScroll = () => {
      scrollPositions.set(routeKey, window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      scrollPositions.set(routeKey, window.scrollY);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [routeKey]);

  useEffect(() => {
    // ChapterPage manages its own section query & saved reading position restoration
    if (location.pathname.startsWith('/chapter/')) return;

    if (navType === 'POP') {
      const saved = scrollPositions.get(routeKey);
      if (typeof saved === 'number') {
        requestAnimationFrame(() => {
          window.scrollTo({ top: saved, behavior: 'auto' });
        });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [routeKey, navType, location.pathname]);
}
