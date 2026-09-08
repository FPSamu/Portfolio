import { skills } from '@/data/skills';
import { Section } from '@/components/layout';
import { useLanguage } from '@/hooks';
import { cn } from '@/utils/cn';
import styles from './Skills.module.css';

/** Herramientas en tabla monoespaciada, sin niveles: solo los nombres. */
export function Skills() {
  const { lang, t } = useLanguage();
  const groups = skills[lang];
  const total = groups.reduce((count, group) => count + group.items.length, 0);

  return (
    <Section
      id="herramientas"
      folio="D1"
      title={t.skills.title}
      meta={t.skills.meta(total)}
      intro={t.skills.intro}
    >
      <div className={styles.board}>
        {groups.map((group) => (
          <div className={styles.group} key={group.label}>
            <div className={cn(styles.groupLabel, 'u-label')}>
              <span>{group.label}</span>
              <span className={styles.groupCount}>
                {String(group.items.length).padStart(2, '0')}
              </span>
            </div>

            <ul className={styles.items}>
              {group.items.map((item) => (
                <li className={styles.item} key={item}>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
