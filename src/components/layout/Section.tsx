import type { ReactNode } from 'react';
import { useInView } from '@/hooks';
import { cn } from '@/utils/cn';
import styles from './Section.module.css';

interface SectionProps {
  id: string;
  /** Folio impreso a la izquierda, como en un periódico. */
  folio: string;
  title: string;
  /** Cifra o nota que se imprime a la derecha del cintillo. */
  meta?: string;
  intro?: string;
  children: ReactNode;
  className?: string;
}

/**
 * Estructura común de sección: cintillo con folio, doble filete que
 * se dibuja solo al entrar en pantalla, y el cuerpo.
 */
export function Section({ id, folio, title, meta, intro, children, className }: SectionProps) {
  const { ref, revealClass } = useInView<HTMLElement>({ threshold: 0.05 });

  return (
    <section
      id={id}
      ref={ref}
      className={cn(styles.section, revealClass, className)}
      aria-labelledby={`${id}-title`}
    >
      <div className="shell">
        <div className={cn(styles.header, 'u-label')}>
          <span className={styles.folio}>{folio}</span>
          <h2 id={`${id}-title`} className={cn(styles.title, 'u-label')}>
            {title}
          </h2>
          {meta && <span className={styles.meta}>{meta}</span>}
        </div>

        <div className={styles.rules} aria-hidden="true">
          <hr className="rule rule--thick rule--draw" />
          <hr className="rule rule--draw" style={{ transitionDelay: '140ms' }} />
        </div>

        {intro && <p className={cn(styles.intro, 'u-lede', 'reveal', revealClass)}>{intro}</p>}

        <div className={styles.body}>{children}</div>
      </div>
    </section>
  );
}
