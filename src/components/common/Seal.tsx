import type { CSSProperties } from 'react';
import styles from './Seal.module.css';

interface SealProps {
  /** Texto que gira en el anillo. Se repite hasta cerrar el círculo. */
  legend: string;
  /** Lo que se imprime en el centro. */
  center?: string;
  size?: string;
}

/**
 * Sello circular con texto en rotación permanente.
 * Es uno de los efectos que ocurren solos: no espera scroll ni hover.
 */
export function Seal({ legend, center = '★', size }: SealProps) {
  const text = `${legend} · ${legend} · `;

  return (
    <div
      className={styles.seal}
      style={size ? ({ '--seal-size': size } as CSSProperties) : undefined}
      aria-hidden="true"
    >
      <svg className={styles.ring} viewBox="0 0 100 100">
        <defs>
          <path
            id="seal-path"
            d="M 50,50 m -39,0 a 39,39 0 1,1 78,0 a 39,39 0 1,1 -78,0"
            fill="none"
          />
        </defs>
        <text>
          <textPath href="#seal-path" startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
      <span className={styles.core}>{center}</span>
    </div>
  );
}
