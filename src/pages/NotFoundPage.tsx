import { Link } from 'react-router-dom';
import { useLanguage } from '@/hooks';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/utils/cn';
import styles from './NotFoundPage.module.css';

/** Página que no salió a imprenta. */
export function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <main className={cn('shell', styles.page)}>
      <span className="u-label">{t.notFound.kicker}</span>
      <p className={cn(styles.code, 'u-display')}>404</p>
      <p className="u-lede">{t.notFound.message}</p>
      <Link className={cn(styles.link, 'u-link', 'u-mono')} to={ROUTES.home}>
        {t.notFound.back}
      </Link>
    </main>
  );
}
