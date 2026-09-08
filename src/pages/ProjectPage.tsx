import { Link, useParams } from 'react-router-dom';
import { getProjectBySlug, projects } from '@/data/projects';
import { Footer } from '@/components/layout';
import { Plate, Reveal } from '@/components/common';
import { ActionLinkRow, Metrics, StatusBadge, TagList } from '@/components/ui';
import { useLanguage } from '@/hooks';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/utils/cn';
import { NotFoundPage } from './NotFoundPage';
import styles from './ProjectPage.module.css';

/**
 * Ficha ampliada de un proyecto, maquetada como el artículo interior
 * del periódico.
 */
export function ProjectPage() {
  const { lang, t } = useLanguage();
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(lang, slug) : undefined;

  if (!project) return <NotFoundPage />;

  const all = projects[lang];
  const currentIndex = all.findIndex((item) => item.slug === project.slug);
  const next = all[(currentIndex + 1) % all.length];

  return (
    <>
      <article className={cn('shell', styles.article)}>
        <hr className="rule" />

        <div className={styles.header}>
          <Link className={cn(styles.back, 'u-label')} to={ROUTES.home}>
            <span aria-hidden="true">←</span>
            <span>{t.projectPage.back}</span>
          </Link>

          <span className={cn(styles.kicker, 'u-label')}>
            {project.kicker} · {project.year}
          </span>

          <h1 className={cn(styles.title, 'u-display')}>
            <span className="reveal-mask is-revealed">
              <span>{project.title}</span>
            </span>
          </h1>

          <p className={cn(styles.summary, 'u-lede')}>{project.summary}</p>
        </div>

        <div className={cn(styles.metaBar, 'u-label')}>
          <StatusBadge visibility={project.visibility} />
          <span className="u-faint">{project.role}</span>
          {project.org && <span className="u-faint">{project.org}</span>}
          <span className={styles.metaSpacer} />
          <span className="u-faint">{project.year}</span>
        </div>

        {project.image && (
          <Reveal className={styles.hero}>
            <Plate image={project.image} ratio="21 / 9" />
          </Reveal>
        )}

        <div className={styles.columns}>
          <Reveal className={cn(styles.body, 'u-body')}>
            {project.body?.length ? (
              project.body.map((paragraph, index) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className={index === 0 ? 'u-dropcap' : undefined}
                >
                  {paragraph}
                </p>
              ))
            ) : (
              <p className={styles.empty}>{t.projectPage.emptyBody}</p>
            )}
          </Reveal>

          <Reveal delay={120} className={styles.sidebar}>
            <div className={styles.sidebarBlock}>
              <span className={cn(styles.sidebarTitle, 'u-label')}>
                {t.projectPage.stack}
              </span>
              <TagList items={project.stack} />
            </div>

            {project.metrics && (
              <div className={styles.sidebarBlock}>
                <span className={cn(styles.sidebarTitle, 'u-label')}>
                  {t.projectPage.numbers}
                </span>
                <Metrics items={project.metrics} />
              </div>
            )}

            <div className={styles.sidebarBlock}>
              <span className={cn(styles.sidebarTitle, 'u-label')}>
                {t.projectPage.links}
              </span>
              {project.links.length > 0 ? (
                <ActionLinkRow links={project.links} />
              ) : (
                <span className={cn(styles.empty, 'u-label')}>
                  {t.projectPage.noLinks}
                </span>
              )}
            </div>
          </Reveal>
        </div>

        <Link className={styles.next} to={ROUTES.project(next.slug)}>
          <span className="u-label u-faint">{t.projectPage.next}</span>
          <span className={cn(styles.nextTitle, 'u-headline')}>{next.title}</span>
        </Link>
      </article>

      <Footer />
    </>
  );
}
