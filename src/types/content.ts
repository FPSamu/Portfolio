/* ═══════════════════════════════════════════════════════════════
   Modelo de contenido del portafolio.
   Todo lo que se publica en la página pasa por estos tipos.
   ═══════════════════════════════════════════════════════════════ */

/** Un enlace externo. `kind` decide el icono y el verbo que se muestra. */
export type LinkKind = 'live' | 'repo' | 'article' | 'store' | 'doc' | 'video';

export interface ContentLink {
  kind: LinkKind;
  label: string;
  href: string;
}

/** Imagen asociada a una entrada. `tone` tinta el duotono al pasar el cursor. */
export interface ContentImage {
  src: string;
  alt: string;
  /** Crédito o pie de foto opcional, se imprime bajo la imagen. */
  caption?: string;
  /**
   * Baño de color al pasar el cursor, aplicado con `mix-blend-mode: color`.
   * Reasigna el tono de TODA la imagen, así que solo sirve para material
   * gráfico o abstracto. Sobre fotografías y capturas usa `'neutral'`:
   * un retrato con baño vermellón sale con la piel roja.
   */
  tone?: 'vermilion' | 'electric' | 'acid' | 'neutral';
  /**
   * `'cover'` (por defecto) recorta para llenar el marco: bien para fotos y
   * capturas apaisadas. `'contain'` muestra la imagen completa, centrada sobre
   * un fondo de papel: es lo que necesitan las capturas de móvil, que se
   * comerían el 65 % de la imagen si se recortaran.
   */
  fit?: 'cover' | 'contain';
  /**
   * Proporción propia del marco, que pisa la que impone la sección.
   * Sin esto, una captura vertical acabaría metida en el 21 / 9 de la ficha.
   */
  ratio?: string;
}

/**
 * Estado de publicación de un proyecto. Distingue los tres casos reales:
 * - `public`  → está online y se puede visitar
 * - `open-source` → el código es público en GitHub
 * - `private` → trabajo real pero sin enlace público (cliente, interno, NDA)
 * - `archived`→ existió, ya no está en línea
 */
export type ProjectVisibility = 'public' | 'open-source' | 'private' | 'archived';

export interface Project {
  slug: string;
  /** Cintillo corto sobre el titular: "APLICACIÓN WEB", "SISTEMA INTERNO"… */
  kicker: string;
  title: string;
  /** Una frase. Es lo que se lee en el índice. */
  summary: string;
  /** Párrafos completos para la ficha ampliada. */
  body?: string[];
  year: string;
  role: string;
  /** Empresa o cliente, si aplica. */
  org?: string;
  stack: string[];
  visibility: ProjectVisibility;
  links: ContentLink[];
  image?: ContentImage;
  /** Los destacados abren la sección como "portada". */
  featured?: boolean;
  /** Métricas opcionales, se imprimen como tabla monoespaciada. */
  metrics?: { label: string; value: string }[];
}

export interface ExperienceEntry {
  slug: string;
  company: string;
  role: string;
  /** Solo el año: es lo que se compone a gran cuerpo en la columna. */
  start: string;
  /** `null` = actualidad. */
  end: string | null;
  /** Periodo legible completo: "Enero 2026 a la fecha". */
  detail: string;
  summary: string;
  /** Logros concretos, uno por viñeta. */
  highlights: string[];
  stack: string[];
  /** Enlaces a cosas concretas en las que se trabajó dentro del puesto. */
  links: ContentLink[];
  image?: ContentImage;
}

export interface EducationEntry {
  slug: string;
  institution: string;
  credential: string;
  start: string;
  end: string | null;
  /** Periodo legible completo: "Agosto 2023 a diciembre 2026". */
  detail: string;
  summary?: string;
  links: ContentLink[];
  image?: ContentImage;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface SiteConfig {
  name: string;
  masthead: string;
  role: string;
  tagline: string;
  email: string;
  /** Se imprime junto a los conmutadores, en la cabecera. */
  availability: string;
  socials: ContentLink[];
  resumeHref: string;
  /** Idiomas, con su nivel. Se imprimen junto al contacto. */
  languages: { name: string; level: string }[];
}
