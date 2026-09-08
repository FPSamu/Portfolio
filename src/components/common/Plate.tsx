import type { CSSProperties } from 'react';
import type { ContentImage } from '@/types/content';
import { cn } from '@/utils/cn';
import styles from './Plate.module.css';

interface PlateProps {
  image: ContentImage;
  /** Proporción por defecto de la sección. `image.ratio` la pisa. */
  ratio?: string;
  /** Deriva vertical continua, para las piezas de portada. */
  drift?: boolean;
  className?: string;
}

const toneClass = {
  vermilion: styles.toneVermilion,
  electric: styles.toneElectric,
  acid: styles.toneAcid,
  neutral: styles.toneNeutral,
} as const;

/**
 * Imagen con tratamiento de grabado: semitono en reposo,
 * color y acercamiento al pasar el cursor.
 */
export function Plate({ image, ratio, drift = false, className }: PlateProps) {
  // La imagen manda sobre la sección: una captura vertical decide su marco.
  const frameRatio = image.ratio ?? ratio;
  const contain = image.fit === 'contain';

  return (
    <figure className={cn(styles.figure, drift && styles.drift, className)}>
      <div
        className={cn(
          styles.frame,
          contain && styles.fitContain,
          toneClass[image.tone ?? 'neutral'],
        )}
        style={frameRatio ? ({ '--plate-ratio': frameRatio } as CSSProperties) : undefined}
      >
        <img className={styles.image} src={image.src} alt={image.alt} loading="lazy" />
      </div>
      {image.caption && <figcaption className={styles.caption}>{image.caption}</figcaption>}
    </figure>
  );
}
