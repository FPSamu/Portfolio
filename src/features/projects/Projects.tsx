import { featuredProjects, indexProjects, projects } from '@/data/projects';
import { Section } from '@/components/layout';
import { useLanguage } from '@/hooks';
import { cn } from '@/utils/cn';
import { FeaturedProject, ProjectIndex } from './components';
import styles from './Projects.module.css';

/**
 * Proyectos propios y académicos, desplegados como reportajes.
 * Los que no vayan marcados como `featured` caen al índice compacto
 * de abajo, donde la lámina persigue al cursor.
 */
export function Projects() {
  const { lang, t } = useLanguage();
  const featured = featuredProjects(lang);
  const index = indexProjects(lang);

  return (
    <Section
      id="obra"
      folio="C1"
      title={t.projects.title}
      meta={t.projects.meta(projects[lang].length)}
      intro={t.projects.intro}
    >
      <div className={styles.featured}>
        {featured.map((project, position) => (
          <FeaturedProject key={project.slug} project={project} index={position} />
        ))}
      </div>

      {index.length > 0 && (
        <>
          <div className={cn(styles.indexHead, 'u-label')}>
            <span>{t.projects.indexHead}</span>
            <span className={styles.indexHeadSpacer} />
            <span>{t.projects.indexHint}</span>
          </div>

          <ProjectIndex projects={index} offset={featured.length} />
        </>
      )}
    </Section>
  );
}
