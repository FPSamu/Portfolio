import { useEffect, useRef, useState } from 'react';

interface Options {
  /** Cuánto del elemento debe verse para disparar. */
  threshold?: number;
  /** Margen del viewport; negativo abajo = espera a que suba más. */
  rootMargin?: string;
  /** Si es false, vuelve a ocultarse al salir (útil para depurar). */
  once?: boolean;
}

/**
 * Añade `is-revealed` cuando el elemento entra en pantalla.
 * Es el motor de todos los revelados por scroll de la página.
 */
export function useInView<T extends HTMLElement = HTMLDivElement>({
  threshold = 0.15,
  rootMargin = '0px 0px -12% 0px',
  once = true,
}: Options = {}) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Sin soporte o con movimiento reducido: mostrar de inmediato.
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.unobserve(node);
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return { ref, inView, revealClass: inView ? 'is-revealed' : '' };
}
