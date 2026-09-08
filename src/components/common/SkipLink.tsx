import { useLanguage } from '@/hooks';

/** Primer elemento enfocable de la página. */
export function SkipLink() {
  const { t } = useLanguage();

  return (
    <a className="skip-link" href="#contenido">
      {t.skipToContent}
    </a>
  );
}
