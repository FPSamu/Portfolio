import { createContext } from 'react';
import type { Lang, UiStrings } from '@/i18n';

export interface LanguageContextValue {
  lang: Lang;
  /** Cadenas de interfaz ya resueltas para el idioma activo. */
  t: UiStrings;
  setLang: (lang: Lang) => void;
  toggle: () => void;
}

/** El contexto vive aparte del provider para no romper Fast Refresh. */
export const LanguageContext = createContext<LanguageContextValue | null>(null);
