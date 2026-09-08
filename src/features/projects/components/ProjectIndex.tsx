import { Link } from 'react-router-dom';
import type { Project } from '@/types/content';
import { useCursorPreview, useLanguage } from '@/hooks';
import { ROUTES } from '@/constants/routes';
import { folio } from '@/utils/format';
import { cn } from '@/utils/cn';
import styles from './ProjectIndex.module.css';

interface Props {
  projects: Project[];
  /** Desplazamiento del número respecto al índice global de la sección. */
  offset?: number;
}

/**
 * Índice de proyectos maquetado como los clasificados de un diario.
 * Al recorrer las filas, una lámina persigue al cursor con inercia:
 * es la forma de enseñar la imagen sin romper la retícula de texto.
 */
export function ProjectIndex({ projects, offset = 0 }: Props) {
  const { t } = useLanguage();
  const { panelRef, preview, show, hide, enabled } = useCursorPreview();

  return (
    <>
      <ul className={styles.list}>
        {projects.map((project, index) => (
          <li
            className={styles.row}
            key={project.slug}
            onPointerEnter={() =>
              project.image &&
              show({ src: project.image.src, alt: project.image.alt })
            }
            onPointerLeave={hide}
          >
            <Link
              className={styles.link}
              to={ROUTES.project(project.slug)}
              onFocus={() =>
                project.image && show({ src: project.image.src, alt: project.image.alt })
              }
              onBlur={hide}
            >
              <span className={styles.number}>{folio(index + offset)}</span>

              <span className={styles.titleCell}>
                <span className={styles.title}>{project.title}</span>
                <span className={styles.summary}>{project.summary}</span>
              </span>

              <span className={styles.status}>{t.status[project.visibility]}</span>

              <span className={styles.year}>
                {project.year}
                <span className={styles.arrow} aria-hidden="true">
                  {' '}
                  ↗
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {enabled && (
        <div
          ref={panelRef}
          className={cn(styles.preview, preview && styles.previewVisible)}
          aria-hidden="true"
        >
          {preview && <img className={styles.previewImage} src={preview.src} alt="" />}
        </div>
      )}
    </>
  );
}
