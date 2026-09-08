import { experience } from '@/data/experience';
import { Section } from '@/components/layout';
import { Plate, Reveal } from '@/components/common';
import { ActionLinkRow, TagList } from '@/components/ui';
import { useLanguage } from '@/hooks';
import { cn } from '@/utils/cn';
import styles from './Experience.module.css';

/**
 * Trayectoria en columna de archivo: el periodo queda fijo mientras
 * se lee la entrada, y un raíl vertical marca el paso del tiempo.
 */
export function Experience() {
  const { lang, t } = useLanguage();
  const entries = experience[lang];

  return (
    <Section
      id="trayectoria"
      folio="B1"
      title={t.experience.title}
      meta={t.experience.meta(entries.length)}
      intro={t.experience.intro}
    >
      <ul className={styles.list}>
        {entries.map((entry) => {
          const isCurrent = entry.end === null;

          return (
            <Reveal as="li" plain key={entry.slug} className={styles.entry}>
              <div className={styles.period}>
                <span className={cn(styles.periodYears, isCurrent && styles.current)}>
                  {entry.start}
                </span>
                <span className="u-label u-faint">
                  {entry.end ?? t.experience.present}
                </span>
                <span className={cn(styles.periodLocation, 'u-label')}>
                  {entry.detail}
                </span>
              </div>

              <div className={styles.rail} aria-hidden="true">
                <span className={cn(styles.marker, isCurrent && styles.markerCurrent)} />
              </div>

              {/* El <li> no se transforma: eso rompería el `position: sticky`
                  del periodo. La animación de entrada vive en el cuerpo. */}
              <Reveal className={styles.body}>
                <div className={styles.heading}>
                  <span className={cn(styles.company, 'u-label')}>{entry.company}</span>
                  <h3 className={cn(styles.role, 'u-headline')}>{entry.role}</h3>
                </div>

                <p className={styles.summary}>{entry.summary}</p>

                <div className={styles.split}>
                  <ul className={styles.highlights}>
                    {entry.highlights.map((highlight) => (
                      <li className={styles.highlight} key={highlight}>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {entry.image && <Plate image={entry.image} ratio="16 / 10" />}
                </div>

                <div className={styles.footer}>
                  <TagList
                    items={entry.stack}
                    label={t.experience.stackLabel(entry.company)}
                  />
                  <ActionLinkRow links={entry.links} />
                </div>
              </Reveal>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
