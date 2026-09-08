import { useLanguage, useTheme } from '@/hooks';
import { cn } from '@/utils/cn';
import styles from './ThemeToggle.module.css';

/** Cambia entre edición matutina (papel) y vespertina (tinta). */
export function ThemeToggle() {
  const { edition, toggle } = useTheme();
  const { t } = useLanguage();
  const isNight = edition === 'night';

  return (
    <button
      type="button"
      onClick={toggle}
      className={cn(styles.toggle, isNight && styles.night)}
      aria-pressed={isNight}
      title={isNight ? t.theme.switchToMorning : t.theme.switchToNight}
    >
      <span className={styles.dial} aria-hidden="true" />
      <span className={styles.label}>{isNight ? t.theme.night : t.theme.morning}</span>
    </button>
  );
}
