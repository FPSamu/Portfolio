import { about } from '@/data/about';
import { Reveal } from '@/components/common';
import { Section } from '@/components/layout';
import { useLanguage } from '@/hooks';
import { cn } from '@/utils/cn';
import styles from './About.module.css';

/** Perfil: texto a dos columnas con capitular y principios de trabajo. */
export function About() {
  const { lang, t } = useLanguage();
  const { paragraphs, principles } = about[lang];

  return (
    <Section
      id="perfil"
      folio="A1"
      title={t.about.title}
      meta={t.about.meta}
      intro={t.about.intro}
    >
      <div className={styles.grid}>
        <Reveal>
          <div className={cn(styles.columns, 'u-body')}>
            <p className="u-dropcap">{paragraphs[0]}</p>
            {paragraphs.slice(1).map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={140} className={styles.aside}>
          <span className={cn(styles.asideTitle, 'u-label')}>{t.about.asideTitle}</span>
          <ul className={styles.principles}>
            {principles.map((principle) => (
              <li className={styles.principle} key={principle}>
                <span>{principle}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
