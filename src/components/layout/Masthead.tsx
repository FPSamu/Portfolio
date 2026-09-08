import { site } from '@/data/site';
import { navItems, sectionIds } from '@/constants/navigation';
import { useActiveSection, useFitText, useLanguage, useScrolled } from '@/hooks';
import { cn } from '@/utils/cn';
import { LanguageToggle, ThemeToggle } from '@/components/common';
import styles from './Masthead.module.css';

/**
 * Cabecera de periódico: señal de disponibilidad, nombre a todo lo ancho e
 * índice de secciones. Al bajar, una barra compacta se desliza desde arriba.
 */
export function Masthead() {
  const { lang, t } = useLanguage();
  const scrolled = useScrolled(320);
  const active = useActiveSection(sectionIds);

  const config = site[lang];
  const items = navItems[lang];
  // El nombre se compone al ancho exacto de la plana.
  const titleRef = useFitText<HTMLSpanElement>(config.masthead);

  return (
    <>
      <header className={cn('shell', styles.masthead)}>
        <hr className="rule" />

        <div className={cn(styles.edition, 'u-label')}>
          <span className={styles.availability}>
            <span className={styles.pip} aria-hidden="true" />
            {config.availability}
          </span>
          <span className={styles.editionSpacer} />
          <LanguageToggle />
          <ThemeToggle />
        </div>

        <hr className="rule rule--double" />

        <div className={styles.titleBlock}>
          <h1 className={cn(styles.title, 'u-display')}>
            <span ref={titleRef} className={styles.titleText}>
              {config.masthead}
            </span>
          </h1>

          <div className={styles.subtitle}>
            <span className="u-label">{config.role}</span>
            <span className="u-label">·</span>
            <span className="u-label">{t.masthead.subtitle}</span>
          </div>
        </div>

        <hr className="rule rule--double" />

        <nav aria-label={t.masthead.navLabel}>
          <ul className={styles.nav}>
            {items.map((item) => (
              <li className={styles.navItem} key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={cn(
                    styles.navLink,
                    'u-label',
                    active === item.id && styles.isActive,
                  )}
                  aria-current={active === item.id ? 'true' : undefined}
                >
                  <span className={styles.navLabel}>{item.label}</span>
                  <span className={styles.navFolio}>{item.folio}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <hr className="rule" />
      </header>

      {/* Barra compacta persistente */}
      <div
        className={cn(styles.sticky, scrolled && styles.stickyVisible)}
        aria-hidden={!scrolled}
      >
        <a href="#top" className={styles.stickyName} title={t.masthead.backToTop}>
          {config.masthead}
        </a>
        <ul className={cn(styles.stickyNav, 'u-label')}>
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={cn(
                  styles.stickyLink,
                  active === item.id && styles.stickyLinkActive,
                )}
                tabIndex={scrolled ? 0 : -1}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <ThemeToggle />
      </div>
    </>
  );
}
