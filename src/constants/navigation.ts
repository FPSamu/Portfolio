import type { Localized } from '@/i18n';

/** Secciones de la portada. El orden define el índice de la cabecera. */
export interface NavItem {
  id: string;
  label: string;
  /** Folio impreso a la derecha, como en el índice de un periódico. */
  folio: string;
}

export const navItems: Localized<NavItem[]> = {
  en: [
    { id: 'perfil', label: 'Profile', folio: 'A1' },
    { id: 'trayectoria', label: 'Experience', folio: 'B1' },
    { id: 'obra', label: 'Projects', folio: 'C1' },
    { id: 'herramientas', label: 'Toolbox', folio: 'D1' },
    { id: 'formacion', label: 'Education', folio: 'D4' },
    { id: 'contacto', label: 'Contact', folio: 'E1' },
  ],
  es: [
    { id: 'perfil', label: 'Perfil', folio: 'A1' },
    { id: 'trayectoria', label: 'Trayectoria', folio: 'B1' },
    { id: 'obra', label: 'Proyectos', folio: 'C1' },
    { id: 'herramientas', label: 'Herramientas', folio: 'D1' },
    { id: 'formacion', label: 'Formación', folio: 'D4' },
    { id: 'contacto', label: 'Contacto', folio: 'E1' },
  ],
};

/** Los ids no cambian con el idioma: sirven para el scroll y el enlace. */
export const sectionIds = navItems.en.map((item) => item.id);
