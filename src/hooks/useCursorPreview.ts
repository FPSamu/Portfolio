import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

interface PreviewState {
  src: string;
  alt: string;
  tone?: string;
}

/**
 * Panel de imagen que persigue al cursor con inercia.
 * El seguimiento vive en un rAF con interpolación, no en el estado de React:
 * así el movimiento es fluido y no provoca un render por cada píxel.
 */
export function useCursorPreview() {
  const panelRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const frame = useRef(0);
  const primed = useRef(false);

  const [preview, setPreview] = useState<PreviewState | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const onPointerMove = (event: PointerEvent) => {
      target.current = { x: event.clientX, y: event.clientY };
      // El primer movimiento coloca el panel sin animar el viaje desde 0,0.
      if (!primed.current) {
        current.current = { ...target.current };
        primed.current = true;
      }
    };

    const tick = () => {
      const ease = 0.14;
      current.current.x += (target.current.x - current.current.x) * ease;
      current.current.y += (target.current.y - current.current.y) * ease;

      const panel = panelRef.current;
      if (panel) {
        const dx = target.current.x - current.current.x;
        panel.style.transform =
          `translate3d(${current.current.x}px, ${current.current.y}px, 0)` +
          ` translate(-50%, -50%) rotate(${dx * 0.035}deg)`;
      }

      frame.current = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    frame.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      cancelAnimationFrame(frame.current);
    };
  }, [reduced]);

  const show = useCallback(
    (next: PreviewState) => {
      if (!reduced) setPreview(next);
    },
    [reduced],
  );

  const hide = useCallback(() => setPreview(null), []);

  return { panelRef, preview, show, hide, enabled: !reduced };
}
