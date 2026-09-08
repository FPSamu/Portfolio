import { LanguageProvider } from '@/providers/LanguageProvider';
import { ThemeProvider } from '@/providers/ThemeProvider';
import { AppRouter } from '@/routes';
import { Grain, ScrollProgress, SkipLink } from '@/components/common';

export default function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <SkipLink />
        <ScrollProgress />
        <AppRouter />
        <Grain />
      </ThemeProvider>
    </LanguageProvider>
  );
}
