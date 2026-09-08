import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { LanguageContext } from '@/context/language-context';
import { DEFAULT_LANG, ui, type Lang } from '@/i18n';

const STORAGE_KEY = 'portfolio:lang';

function readInitialLang(): Lang {
  if (typeof window === 'undefined') return DEFAULT_LANG;

  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === 'en' || stored === 'es') return stored;

  // El inglés es el idioma de la edición por defecto, aunque el navegador
  // esté en español: quien recibe este portafolio no siempre lo habla.
  return DEFAULT_LANG;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(readInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);

  const toggle = useCallback(() => {
    setLang((current) => (current === 'en' ? 'es' : 'en'));
  }, []);

  const value = useMemo(
    () => ({ lang, t: ui[lang], setLang, toggle }),
    [lang, toggle],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
