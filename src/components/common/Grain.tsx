import styles from './Grain.module.css';

/** Grano de papel prensa sobre toda la página. Puramente decorativo. */
export function Grain() {
  return <div className={styles.grain} aria-hidden="true" />;
}
