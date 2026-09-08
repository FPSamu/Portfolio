import { createContext } from 'react';

export type Edition = 'morning' | 'night';

export interface ThemeContextValue {
  edition: Edition;
  toggle: () => void;
}

/** El contexto vive aparte del provider para no romper Fast Refresh. */
export const ThemeContext = createContext<ThemeContextValue | null>(null);
