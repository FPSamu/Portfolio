import { education } from '@/data/education';
import { Section } from '@/components/layout';
import { Plate, Reveal } from '@/components/common';
import { ActionLinkRow } from '@/components/ui';
import { useLanguage } from '@/hooks';
import { cn } from '@/utils/cn';
import styles from './Education.module.css';

/** Formación. Acepta entradas con y sin imagen. */
export function Education() {
  const { lang, t } = useLanguage();
  const entries = education[lang];

  return (
    <Section
      id="formacion"
      folio="D4"
      title={t.education.title}
      meta={t.education.meta(entries.length)}
      intro={t.education.intro}
    >
      <ul className={styles.list}>
        {entries.map((entry) => (
          <Reveal as="li" key={entry.slug} className={styles.entry}>
            <div className={styles.body}>
              <span className={cn(styles.period, 'u-label')}>{entry.detail}</span>
              <h3 className={cn(styles.credential, 'u-headline')}>{entry.credential}</h3>
              <span className={cn(styles.institution, 'u-label')}>{entry.institution}</span>
              {entry.summary && <p className={styles.summary}>{entry.summary}</p>}
              <div className={styles.links}>
                <ActionLinkRow links={entry.links} />
              </div>
            </div>

            {entry.image ? (
              <Plate image={entry.image} ratio="16 / 10" />
            ) : (
              <div className={cn(styles.stamp, 'u-label')} aria-hidden="true">
                {t.education.noImage}
              </div>
            )}
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
