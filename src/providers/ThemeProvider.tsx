import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ThemeContext, type Edition } from '@/context/theme-context';

const STORAGE_KEY = 'portfolio:edition';

function readInitialEdition(): Edition {
  if (typeof window === 'undefined') return 'morning';

  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === 'morning' || stored === 'night') return stored;

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'night' : 'morning';
}

/** Matutina (papel) y Vespertina (tinta). El tema se escribe en <html>. */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [edition, setEdition] = useState<Edition>(readInitialEdition);

  useEffect(() => {
    document.documentElement.dataset.theme = edition;
    window.localStorage.setItem(STORAGE_KEY, edition);
  }, [edition]);

  const toggle = useCallback(() => {
    setEdition((current) => (current === 'morning' ? 'night' : 'morning'));
  }, []);

  const value = useMemo(() => ({ edition, toggle }), [edition, toggle]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
