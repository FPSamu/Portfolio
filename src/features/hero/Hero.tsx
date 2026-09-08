import type { CSSProperties } from 'react';
import { site } from '@/data/site';
import { hero } from '@/data/hero';
import { Plate, Reveal, Seal } from '@/components/common';
import { useInView, useLanguage, useMagnetic } from '@/hooks';
import { cn } from '@/utils/cn';
import styles from './Hero.module.css';

/**
 * Pieza de portada: titular a gran cuerpo, entradilla con capitular,
 * lámina con deriva y sello giratorio.
 */
export function Hero() {
  const { lang, t } = useLanguage();
  const { ref, revealClass } = useInView<HTMLDivElement>({ threshold: 0 });
  const ctaRef = useMagnetic<HTMLAnchorElement>(0.22);

  const config = site[lang];
  const { portrait, facts, stats } = hero[lang];
  const { headline, lede } = t.hero;

  return (
    <div id="top" ref={ref} className={cn('shell', styles.hero, revealClass)}>
      <div className={styles.grid}>
        <div className={styles.lead}>
          <div className={cn(styles.kicker, 'u-label')}>
            <span>{t.hero.kickerLeft}</span>
            <span className={styles.kickerRule} />
            <span>{t.hero.kickerRight}</span>
          </div>

          <h2 className={cn(styles.headline, 'u-display')}>
            <span className="reveal-mask">
              <span>{headline.lead}</span>
            </span>
            <span
              className="reveal-mask"
              style={{ '--reveal-delay': '120ms' } as CSSProperties}
            >
              <span>
                <em>{headline.em}</em>
              </span>
            </span>
            <span
              className="reveal-mask"
              style={{ '--reveal-delay': '240ms' } as CSSProperties}
            >
              <span>{headline.tail}</span>
            </span>
          </h2>

          <Reveal delay={340}>
            <p className={cn(styles.lede, 'u-lede', 'u-dropcap')}>
              {lede.before}
              <span className="u-mark">{lede.mark}</span>
              {lede.after}
            </p>
          </Reveal>

          <Reveal delay={440} className={styles.actions}>
            <a ref={ctaRef} className={styles.cta} href="#obra">
              <span>{t.hero.cta}</span>
              <span aria-hidden="true">↓</span>
            </a>
            <a className="u-link u-mono" href={`mailto:${config.email}`}>
              {config.email}
            </a>
          </Reveal>
        </div>

        <Reveal delay={200} className={styles.aside}>
          <div className={styles.plateWrap}>
            <Plate image={portrait} ratio="4 / 5" drift />
            <div className={styles.seal}>
              <Seal legend={t.hero.sealLegend} center="↓" size="7.5rem" />
            </div>
          </div>

          <dl className={styles.facts}>
            {facts.map((fact) => (
              <div className={styles.fact} key={fact.label}>
                <dt className={cn(styles.factLabel, 'u-label')}>{fact.label}</dt>
                <div className="u-leader" aria-hidden="true" />
                <dd className={styles.factValue}>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <div className={styles.stats}>
        {stats.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 90} className={styles.stat}>
            <span className={styles.statValue}>{stat.value}</span>
            <span className={cn(styles.statLabel, 'u-label')}>{stat.label}</span>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
