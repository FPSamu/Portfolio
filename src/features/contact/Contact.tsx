import { site } from '@/data/site';
import { Section } from '@/components/layout';
import { Reveal } from '@/components/common';
import { ActionLink } from '@/components/ui';
import { useLanguage } from '@/hooks';
import { cn } from '@/utils/cn';
import styles from './Contact.module.css';

/** Cierre de la edición: la llamada a escribir. */
export function Contact() {
  const { lang, t } = useLanguage();
  const config = site[lang];
  const { headline } = t.contact;

  return (
    <Section id="contacto" folio="E1" title={t.contact.title} meta={t.contact.meta}>
      <div className={styles.grid}>
        <Reveal>
          <h3 className={cn(styles.headline, 'u-display')}>
            {headline.lead} <em>{headline.em}</em> {headline.tail}
          </h3>

          <a className={styles.mail} href={`mailto:${config.email}`}>
            {config.email}
          </a>
        </Reveal>

        <Reveal delay={140} className={styles.aside}>
          <span className={cn(styles.availability, 'u-label')}>
            <span className={styles.pip} aria-hidden="true" />
            {config.availability}
          </span>

          <div className={styles.asideBlock}>
            <span className={cn(styles.asideTitle, 'u-label')}>{t.contact.elsewhere}</span>
            <ul className={styles.socials}>
              {config.socials.map((social) => (
                <li key={social.label}>
                  <ActionLink link={social} />
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.asideBlock}>
            <span className={cn(styles.asideTitle, 'u-label')}>{t.contact.languages}</span>
            <ul className={styles.languages}>
              {config.languages.map((language) => (
                <li className={styles.language} key={language.name}>
                  <span>{language.name}</span>
                  <span className="u-leader" aria-hidden="true" />
                  <span className={styles.languageLevel}>{language.level}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.asideBlock}>
            <span className={cn(styles.asideTitle, 'u-label')}>{t.contact.resume}</span>
            <a className="u-link u-mono" href={config.resumeHref} download>
              {t.contact.resumeLink}
            </a>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
