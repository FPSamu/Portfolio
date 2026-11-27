import type { ContentImage } from '@/types/content';
import type { Localized } from '@/i18n';
// ⬇️ Cambia esta importación por tu retrato: `import portrait from '@/assets/images/retrato.jpg';`
import portrait from '@/assets/images/me.jpeg';

export interface HeroFact {
  label: string;
  value: string;
}

export interface HeroContent {
  /** Retrato de portada. Se compone en vertical, proporción 4 / 5. */
  portrait: ContentImage;
  facts: HeroFact[];
  /** Cifras verificables, todas procedentes del currículum. */
  stats: { value: string; label: string }[];
}

export const hero: Localized<HeroContent> = {
  en: {
    portrait: {
      src: portrait,
      alt: 'Portrait of Samuel Pia Figueroa',
      tone: 'neutral',
    },
    facts: [
      { label: 'Currently', value: 'Oracle · Software Engineering' },
      { label: 'Degree', value: 'ITESO · Software Engineering, 2026' },
      { label: 'Available', value: 'January 2027' },
      { label: 'Work rights', value: 'EU citizen · No visa needed' },
    ],
    stats: [
      { value: '1.5 M', label: 'Users of the tools I test at Oracle' },
      { value: '450+', label: 'Active users on RewardsHub' },
      { value: '200+', label: 'Automated test cases written' },
    ],
  },
  es: {
    portrait: {
      src: portrait,
      alt: 'Retrato de Samuel Pia Figueroa',
      tone: 'neutral',
    },
    facts: [
      { label: 'Actualmente', value: 'Oracle · Software Engineering' },
      { label: 'Formación', value: 'ITESO · Ing. en Software, 2026' },
      { label: 'Disponible', value: 'Enero 2027' },
      { label: 'Permiso de trabajo', value: 'Ciudadano UE · Sin visa' },
    ],
    stats: [
      { value: '1.5 M', label: 'Usuarios de las herramientas que pruebo en Oracle' },
      { value: '450+', label: 'Usuarios activos en RewardsHub' },
      { value: '200+', label: 'Casos de prueba automatizados' },
    ],
  },
};
