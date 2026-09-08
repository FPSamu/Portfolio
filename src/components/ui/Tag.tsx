import { useLanguage } from '@/hooks';
import styles from './Tag.module.css';

/** Lista de tecnologías, impresa en monoespaciada. */
export function TagList({ items, label }: { items: string[]; label?: string }) {
  const { t } = useLanguage();
  if (items.length === 0) return null;

  return (
    <ul className={styles.list} aria-label={label ?? t.tags}>
      {items.map((item) => (
        <li className={styles.tag} key={item}>
          {item}
        </li>
      ))}
    </ul>
  );
}
