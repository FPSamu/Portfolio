import type { ContentLink, LinkKind } from '@/types/content';
import styles from './ActionLink.module.css';

/** Glifo por tipo de enlace. Da una pista visual sin cargar una librería de iconos. */
const glyphByKind: Record<LinkKind, string> = {
  live: '↗',
  repo: '⌥',
  article: '¶',
  store: '⬇',
  doc: '▤',
  video: '▶',
};

export function ActionLink({ link }: { link: ContentLink }) {
  const isExternal = link.href.startsWith('http');

  return (
    <a
      className={styles.link}
      href={link.href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noreferrer noopener' : undefined}
    >
      {link.label}
      <span className={styles.glyph} aria-hidden="true">
        {glyphByKind[link.kind]}
      </span>
    </a>
  );
}

export function ActionLinkRow({ links }: { links: ContentLink[] }) {
  if (links.length === 0) return null;

  return (
    <div className={styles.row}>
      {links.map((link) => (
        <ActionLink key={`${link.kind}-${link.href}-${link.label}`} link={link} />
      ))}
    </div>
  );
}
