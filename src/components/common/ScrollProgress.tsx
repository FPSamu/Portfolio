import { useScrollProgress } from '@/hooks';
import styles from './ScrollProgress.module.css';

/** Barra de avance de lectura: la tinta que se va imprimiendo. */
export function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div className={styles.track} aria-hidden="true">
      <div className={styles.bar} style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}
