import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Al cambiar de ruta, el papel vuelve a empezar por arriba. */
export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return null;
}
