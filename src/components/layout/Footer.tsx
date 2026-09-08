import { site } from '@/data/site';
import { navItems } from '@/constants/navigation';
import { ActionLink } from '@/components/ui';
import { useLanguage } from '@/hooks';
import { cn } from '@/utils/cn';
import styles from './Footer.module.css';

/** Colofón: los créditos de imprenta al pie de la edición. */
export function Footer() {
  const { lang, t } = useLanguage();
  const config = site[lang];

  return (
    <footer className={cn('shell', styles.footer)}>
      <hr className="rule rule--double" />

      <div className={styles.colophon}>
        <div className={styles.block}>
          <span className={cn(styles.blockTitle, 'u-label')}>{t.footer.index}</span>
          <ul className={styles.list}>
            {navItems[lang].map((item) => (
              <li key={item.id}>
                <a className="u-link" href={`#${item.id}`}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.block}>
          <span className={cn(styles.blockTitle, 'u-label')}>{t.footer.elsewhere}</span>
          <ul className={styles.list}>
            {config.socials.map((social) => (
              <li key={social.label}>
                <ActionLink link={social} />
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.block}>
          <span className={cn(styles.blockTitle, 'u-label')}>
            {t.footer.correspondence}
          </span>
          <a className="u-link u-mono" href={`mailto:${config.email}`}>
            {config.email}
          </a>
          <span className={cn('u-label', 'u-faint')}>{config.availability}</span>
        </div>

        <div className={styles.block}>
          <span className={cn(styles.blockTitle, 'u-label')}>{t.footer.colophon}</span>
          <p className={cn(styles.press, 'u-faint')}>{t.footer.colophonText}</p>
        </div>
      </div>

      <hr className="rule" />

      <div className={cn(styles.foot, 'u-label')}>
        <span>
          © {new Date().getFullYear()} {config.name}
        </span>
        <span className={styles.footSpacer} />
      </div>
    </footer>
  );
}
