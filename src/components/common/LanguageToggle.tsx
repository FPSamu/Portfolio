import { useLanguage } from '@/hooks';
import { LANGS, type Lang } from '@/i18n';
import { cn } from '@/utils/cn';
import styles from './LanguageToggle.module.css';

const label: Record<Lang, string> = { en: 'EN', es: 'ES' };
const title: Record<Lang, string> = { en: 'Read in English', es: 'Leer en español' };

/** Conmutador de idioma. El inglés es la edición por defecto. */
export function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div className={styles.toggle} role="group" aria-label="Language / Idioma">
      {LANGS.map((option) => (
        <button
          key={option}
          type="button"
          className={cn(styles.option, option === lang && styles.active)}
          onClick={() => setLang(option)}
          aria-pressed={option === lang}
          title={title[option]}
        >
          {label[option]}
        </button>
      ))}
    </div>
  );
}
