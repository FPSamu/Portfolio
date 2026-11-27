import type { CSSProperties } from 'react';
import styles from './Ticker.module.css';

interface TickerProps {
  items: string[];
  /** Segundos que tarda una vuelta completa. Por defecto escala con el número de elementos. */
  duration?: number;
}

/**
 * Cinta de teletipo bajo la cabecera, en bucle infinito.
 * Se pintan dos grupos idénticos que se desplazan juntos un 100 % de su ancho:
 * cuando el primero sale por la izquierda, el segundo ocupa exactamente su lugar,
 * así que no hay costura sin importar el ancho de la pantalla.
 */
export function Ticker({ items, duration = items.length * 9 }: TickerProps) {
  return (
    <div
      className={styles.ticker}
      style={{ '--ticker-duration': `${duration}s` } as CSSProperties}
    >
      {/* Un solo pase es legible para lectores de pantalla; el resto es decorado. */}
      <span className="visually-hidden">{items.join('. ')}</span>
      {[0, 1].map((copy) => (
        <div className={styles.group} aria-hidden="true" key={copy}>
          {items.map((item) => (
            <span className={styles.item} key={item}>
              <span className={styles.dot} />
              {item}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
