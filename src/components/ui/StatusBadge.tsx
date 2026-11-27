import type { ProjectVisibility } from '@/types/content';
import { useLanguage } from '@/hooks';
import { cn } from '@/utils/cn';
import styles from './StatusBadge.module.css';

const tone: Record<ProjectVisibility, string> = {
  public: styles.public,
  'open-source': styles.openSource,
  private: styles.private,
  archived: styles.archived,
};

/** Distingue de un vistazo los tres tipos de proyecto del portafolio. */
export function StatusBadge({ visibility }: { visibility: ProjectVisibility }) {
  const { t } = useLanguage();

  return (
    <span className={cn(styles.badge, tone[visibility])}>
      <span className={styles.pip} aria-hidden="true" />
      {t.status[visibility]}
    </span>
  );
}
