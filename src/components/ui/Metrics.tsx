import styles from './Metrics.module.css';

interface Metric {
  label: string;
  value: string;
}

/** Cifras del proyecto, maquetadas como una tabla de cotizaciones. */
export function Metrics({ items }: { items: Metric[] }) {
  if (items.length === 0) return null;

  return (
    <dl className={styles.table}>
      {items.map((metric) => (
        <div className={styles.row} key={metric.label}>
          <dt className={styles.label}>{metric.label}</dt>
          <div className="u-leader" aria-hidden="true" />
          <dd className={styles.value}>{metric.value}</dd>
        </div>
      ))}
    </dl>
  );
}
