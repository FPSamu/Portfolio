import { useEffect, useRef } from 'react';

/**
 * Ajusta el tamaño de fuente para que el texto ocupe exactamente el ancho
 * de su contenedor. Es lo que hace una cabecera de periódico: el nombre
 * cruza la plana de margen a margen, mida lo que mida.
 *
 * El elemento debe ser `inline-block` y `white-space: nowrap`.
 */
export function useFitText<T extends HTMLElement = HTMLSpanElement>(text: string) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const node = ref.current;
    const parent = node?.parentElement;
    if (!node || !parent) return;

    const fit = () => {
      const available = parent.clientWidth;
      if (!available) return;

      // Primera estimación por regla de tres desde un tamaño de referencia.
      const probe = 100;
      node.style.fontSize = `${probe}px`;
      const natural = node.getBoundingClientRect().width;
      if (!natural) return;

      let size = (available / natural) * probe;
      node.style.fontSize = `${size}px`;

      // Fraunces es una fuente variable: su eje óptico cambia el ancho de
      // los glifos con el cuerpo, así que la primera estimación se queda
      // corta o se pasa. Dos correcciones bastan para clavarlo.
      for (let pass = 0; pass < 3; pass += 1) {
        const width = node.getBoundingClientRect().width;
        if (!width || Math.abs(width - available) < 0.5) break;
        size *= available / width;
        node.style.fontSize = `${size}px`;
      }

      // Margen mínimo: el contenedor recorta y no queremos comernos la última letra.
      node.style.fontSize = `${size * 0.999}px`;
    };

    fit();

    const observer = new ResizeObserver(fit);
    observer.observe(parent);

    // Sin esto el ajuste se calcularía contra la tipografía de reserva.
    document.fonts?.ready.then(fit).catch(() => {});

    return () => observer.disconnect();
  }, [text]);

  return ref;
}
