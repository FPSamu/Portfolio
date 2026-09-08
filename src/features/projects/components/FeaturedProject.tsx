import { Link } from 'react-router-dom';
import type { Project } from '@/types/content';
import { Plate, Reveal } from '@/components/common';
import { ActionLinkRow, Metrics, StatusBadge, TagList } from '@/components/ui';
import { useLanguage } from '@/hooks';
import { ROUTES } from '@/constants/routes';
import { folio } from '@/utils/format';
import { cn } from '@/utils/cn';
import styles from './FeaturedProject.module.css';

interface Props {
  project: Project;
  index: number;
}

/** Pieza destacada: la "portada" de un proyecto, con lámina a media página. */
export function FeaturedProject({ project, index }: Props) {
  const { t } = useLanguage();

  return (
    <article className={styles.piece}>
      <Reveal className={styles.body}>
        <div className={cn(styles.head, 'u-label')}>
          <span className={styles.number}>{folio(index)}</span>
          <span>{project.kicker}</span>
          <span>·</span>
          <span>{project.year}</span>
        </div>

        <h3 className={cn(styles.title, 'u-headline')}>
          <Link className={styles.titleLink} to={ROUTES.project(project.slug)}>
            {project.title}
          </Link>
        </h3>

        <p className={cn(styles.summary, 'u-lede')}>{project.summary}</p>

        <div className={cn(styles.meta, 'u-label')}>
          <StatusBadge visibility={project.visibility} />
          <span className="u-faint">{project.role}</span>
          {project.org && <span className="u-faint">· {project.org}</span>}
        </div>

        <TagList items={project.stack} label={t.projects.stackLabel(project.title)} />

        {project.metrics && <Metrics items={project.metrics} />}

        <ActionLinkRow links={project.links} />
      </Reveal>

      <Reveal delay={120} className={styles.media}>
        {project.image && <Plate image={project.image} ratio="4 / 3" />}
      </Reveal>
    </article>
  );
}
