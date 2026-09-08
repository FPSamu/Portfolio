import type { CSSProperties } from 'react';
import styles from './Ticker.module.css';

interface TickerProps {
  items: string[];
  /** Segundos que tarda una vuelta completa. */
  duration?: number;
}

/**
 * Cinta de teletipo bajo la cabecera. Corre sola, se detiene al pasar
 * el cursor. La lista se duplica para que el bucle no tenga costura.
 */
export function Ticker({ items, duration = 46 }: TickerProps) {
  const loop = [...items, ...items];

  return (
    <div
      className={styles.ticker}
      style={{ '--ticker-duration': `${duration}s` } as CSSProperties}
    >
      {/* Un solo pase es legible para lectores de pantalla; el resto es decorado. */}
      <span className="visually-hidden">{items.join('. ')}</span>
      <div className={styles.track} aria-hidden="true">
        {loop.map((item, index) => (
          <span className={styles.item} key={`${item}-${index}`}>
            <span className={styles.dot} />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
