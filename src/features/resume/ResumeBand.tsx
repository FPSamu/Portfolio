import { site } from '@/data/site';
import { Reveal } from '@/components/common';
import { useLanguage } from '@/hooks';
import { cn } from '@/utils/cn';
import styles from './ResumeBand.module.css';

/** Banda a sangre con la descarga del CV y una marca de agua en movimiento. */
export function ResumeBand() {
  const { lang, t } = useLanguage();

  return (
    <aside className={styles.band} aria-labelledby="cv-title">
      <div className={styles.watermark} aria-hidden="true">
        {Array.from({ length: 6 }, (_, index) => (
          <span key={index}>{t.resume.watermark}&nbsp;·&nbsp;</span>
        ))}
      </div>

      <div className={cn('shell', styles.inner)}>
        <Reveal className={styles.copy}>
          <span className="u-label">{t.resume.kicker}</span>
          <h2 id="cv-title" className={cn(styles.title, 'u-display')}>
            {t.resume.title}
          </h2>
          <p className={styles.note}>{t.resume.note}</p>
        </Reveal>

        <Reveal delay={120}>
          <a className={styles.download} href={site[lang].resumeHref} download>
            <span>{t.resume.download}</span>
            <span className={styles.arrow} aria-hidden="true">
              ↓
            </span>
          </a>
        </Reveal>
      </div>
    </aside>
  );
}
