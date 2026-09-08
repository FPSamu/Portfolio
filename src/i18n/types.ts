/** Idiomas de la edición. El inglés es el idioma por defecto. */
export type Lang = 'en' | 'es';

export const LANGS: Lang[] = ['en', 'es'];
export const DEFAULT_LANG: Lang = 'en';

/** Cualquier contenido que exista en los dos idiomas. */
export type Localized<T> = Record<Lang, T>;
