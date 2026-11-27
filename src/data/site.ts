import type { SiteConfig } from '@/types/content';
import type { Localized } from '@/i18n';

const socials = [
  { kind: 'repo', label: 'GitHub', href: 'https://github.com/FPSamu' },
  { kind: 'doc', label: 'LinkedIn', href: 'https://www.linkedin.com/in/samupif/' },
] as const;

export const site: Localized<SiteConfig> = {
  en: {
    name: 'Samuel Pia Figueroa',
    masthead: 'Samuel Pia Figueroa',
    role: 'Software Engineer',
    tagline: 'Software that gets used every day.',
    email: 'samuel.pia@outlook.com',
    availability: 'Open to full-time opportunities',
    resumeHref: `${import.meta.env.BASE_URL}documents/cv.pdf`,
    socials: [...socials],
    languages: [
      { name: 'Spanish', level: 'Native' },
      { name: 'English', level: 'Professional' },
      { name: 'Italian', level: 'Conversational' },
    ],
  },
  es: {
    name: 'Samuel Pia Figueroa',
    masthead: 'Samuel Pia Figueroa',
    role: 'Ingeniero de Software',
    tagline: 'Software que se usa todos los días.',
    email: 'samuel.pia@outlook.com',
    availability: 'Abierto a oportunidades de tiempo completo',
    resumeHref: `${import.meta.env.BASE_URL}documents/cv.pdf`,
    socials: [...socials],
    languages: [
      { name: 'Español', level: 'Nativo' },
      { name: 'Inglés', level: 'Profesional' },
      { name: 'Italiano', level: 'Conversacional' },
    ],
  },
};
