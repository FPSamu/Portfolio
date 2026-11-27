import type { Localized } from './types';

/**
 * Cadenas de la interfaz: rótulos, cintillos y botones.
 * El contenido editorial (proyectos, trayectoria) vive en `src/data/`.
 */
export interface UiStrings {
  skipToContent: string;
  languageName: string;
  languageSwitch: string;

  masthead: {
    subtitle: string;
    navLabel: string;
    backToTop: string;
  };

  theme: {
    morning: string;
    night: string;
    switchToMorning: string;
    switchToNight: string;
  };

  hero: {
    kickerLeft: string;
    kickerRight: string;
    headline: { lead: string; em: string; tail: string };
    lede: { before: string; mark: string; after: string };
    cta: string;
    sealLegend: string;
  };

  about: {
    title: string;
    meta: string;
    intro: string;
    asideTitle: string;
  };

  experience: {
    title: string;
    meta: (count: number) => string;
    intro: string;
    present: string;
    stackLabel: (company: string) => string;
  };

  projects: {
    title: string;
    meta: (count: number) => string;
    intro: string;
    indexHead: string;
    indexHint: string;
    stackLabel: (title: string) => string;
  };

  skills: {
    title: string;
    meta: (count: number) => string;
    intro: string;
  };

  education: {
    title: string;
    meta: (count: number) => string;
    intro: string;
    noImage: string;
  };

  resume: {
    kicker: string;
    title: string;
    note: string;
    download: string;
    watermark: string;
  };

  contact: {
    title: string;
    meta: string;
    headline: { lead: string; em: string; tail: string };
    elsewhere: string;
    languages: string;
    resume: string;
    resumeLink: string;
  };

  status: {
    public: string;
    'open-source': string;
    private: string;
    archived: string;
  };

  footer: {
    index: string;
    elsewhere: string;
    correspondence: string;
    colophon: string;
    colophonText: string;
  };

  projectPage: {
    back: string;
    stack: string;
    numbers: string;
    links: string;
    noLinks: string;
    emptyBody: string;
    next: string;
  };

  notFound: {
    kicker: string;
    message: string;
    back: string;
  };

  tags: string;
}

const en: UiStrings = {
  skipToContent: 'Skip to content',
  languageName: 'English',
  languageSwitch: 'Read in Spanish',

  masthead: {
    subtitle: 'Professional portfolio',
    navLabel: 'Sections',
    backToTop: 'Back to top',
  },

  theme: {
    morning: 'Morning edition',
    night: 'Evening edition',
    switchToMorning: 'Switch to the morning edition',
    switchToNight: 'Switch to the evening edition',
  },

  hero: {
    kickerLeft: 'Special edition',
    kickerRight: 'Front page',
    headline: { lead: 'Software that', em: 'gets used', tail: 'every day.' },
    lede: {
      before:
        'I am a Software Engineering graduate from ITESO. I build AI agents and test automation at Oracle, regulated banking systems at Murciélago Software, and my own loyalty platform, with ',
      mark: 'three apps published on the App Store',
      after: '. I am looking for my first full-time role, starting January 2027.',
    },
    cta: 'See my work',
    sealLegend: 'Open to opportunities',
  },

  about: {
    title: 'Profile',
    meta: 'Who is writing',
    intro: 'Who I am, what I have built and what I am looking for.',
    asideTitle: 'How I work',
  },

  experience: {
    title: 'Experience',
    meta: (count) => `${count} roles`,
    intro: 'Where I work, what I build there and what stayed running.',
    present: 'Present',
    stackLabel: (company) => `Technologies at ${company}`,
  },

  projects: {
    title: 'Projects',
    meta: (count) => `${count} pieces`,
    intro: 'What I have built on my own.',
    indexHead: 'Also in this issue',
    indexHint: 'Hover to preview',
    stackLabel: (title) => `Technologies in ${title}`,
  },

  skills: {
    title: 'Toolbox',
    meta: (count) => `${count} entries`,
    intro: 'Languages, tools and technologies I work with.',
  },

  education: {
    title: 'Education',
    meta: (count) => `${count} entries`,
    intro: 'My education.',
    noImage: 'No image',
  },

  resume: {
    kicker: 'Document · E0',
    title: 'The résumé, on one page.',
    note: 'The printable version, with dates, technologies and references.',
    download: 'Download PDF',
    watermark: 'Résumé',
  },

  contact: {
    title: 'Contact',
    meta: 'Letters to the editor',
    headline: { lead: 'Looking for my', em: 'next', tail: 'team.' },
    elsewhere: 'Elsewhere',
    languages: 'Languages',
    resume: 'Résumé',
    resumeLink: 'Download PDF ↓',
  },

  status: {
    public: 'Live',
    'open-source': 'Open source',
    private: 'No public link',
    archived: 'Archived',
  },

  footer: {
    index: 'Index',
    elsewhere: 'Where to find me',
    correspondence: 'Get in touch',
    colophon: 'Colophon',
    colophonText:
      'Set in Fraunces, Newsreader and JetBrains Mono. Built with React and Vite. No analytics, no cookies.',
  },

  projectPage: {
    back: 'Back to the front page',
    stack: 'Technologies',
    numbers: 'Numbers',
    links: 'Links',
    noLinks: 'No public link',
    emptyBody: 'No long-form text yet.',
    next: 'Next piece',
  },

  notFound: {
    kicker: 'Printing error',
    message: 'This page never made it to the edition.',
    back: 'Back to the front page',
  },

  tags: 'Technologies',
};

const es: UiStrings = {
  skipToContent: 'Saltar al contenido',
  languageName: 'Español',
  languageSwitch: 'Leer en inglés',

  masthead: {
    subtitle: 'Portafolio profesional',
    navLabel: 'Secciones',
    backToTop: 'Volver arriba',
  },

  theme: {
    morning: 'Edición matutina',
    night: 'Edición vespertina',
    switchToMorning: 'Cambiar a la edición matutina',
    switchToNight: 'Cambiar a la edición vespertina',
  },

  hero: {
    kickerLeft: 'Edición especial',
    kickerRight: 'Portada',
    headline: { lead: 'Software que se', em: 'usa todos', tail: 'los días.' },
    lede: {
      before:
        'Soy ingeniero en Software egresado del ITESO. Construyo agentes de IA y automatización de pruebas en Oracle, sistemas de banca regulada en Murciélago Software y mi propia plataforma de lealtad, con ',
      mark: 'dos aplicaciones publicadas en la App Store',
      after: '. Busco mi primer puesto de tiempo completo, a partir de enero de 2027.',
    },
    cta: 'Ver mi trabajo',
    sealLegend: 'Abierto a oportunidades',
  },

  about: {
    title: 'Perfil',
    meta: 'Quién firma',
    intro: 'Quién soy, qué he construido y qué busco.',
    asideTitle: 'Cómo trabajo',
  },

  experience: {
    title: 'Trayectoria',
    meta: (count) => `${count} puestos`,
    intro: 'Dónde trabajo, qué construyo allí y qué quedó funcionando.',
    present: 'Actualidad',
    stackLabel: (company) => `Tecnologías en ${company}`,
  },

  projects: {
    title: 'Proyectos',
    meta: (count) => `${count} piezas`,
    intro: 'Lo que he construido por mi cuenta.',
    indexHead: 'También en este número',
    indexHint: 'Pasa el cursor',
    stackLabel: (title) => `Tecnologías de ${title}`,
  },

  skills: {
    title: 'Herramientas',
    meta: (count) => `${count} entradas`,
    intro: 'Lenguajes, herramientas y tecnologías con las que trabajo.',
  },

  education: {
    title: 'Formación',
    meta: (count) => `${count} entradas`,
    intro: 'Mi formación.',
    noImage: 'Sin imagen',
  },

  resume: {
    kicker: 'Documento · E0',
    title: 'El currículum, en una hoja.',
    note: 'La versión imprimible, con fechas, tecnologías y referencias.',
    download: 'Descargar PDF',
    watermark: 'Currículum',
  },

  contact: {
    title: 'Contacto',
    meta: 'Cartas al director',
    headline: { lead: 'Busco mi', em: 'próximo', tail: 'equipo.' },
    elsewhere: 'En otros sitios',
    languages: 'Idiomas',
    resume: 'Currículum',
    resumeLink: 'Descargar PDF ↓',
  },

  status: {
    public: 'En línea',
    'open-source': 'Código abierto',
    private: 'Sin enlace público',
    archived: 'Archivado',
  },

  footer: {
    index: 'Índice',
    elsewhere: 'Dónde encontrarme',
    correspondence: 'Correspondencia',
    colophon: 'Colofón',
    colophonText:
      'Compuesto en Fraunces, Newsreader y JetBrains Mono. Construido con React y Vite. Sin analítica, sin cookies.',
  },

  projectPage: {
    back: 'Volver a la portada',
    stack: 'Tecnologías',
    numbers: 'Cifras',
    links: 'Enlaces',
    noLinks: 'Sin enlace público',
    emptyBody: 'Todavía sin texto largo.',
    next: 'Siguiente pieza',
  },

  notFound: {
    kicker: 'Error de imprenta',
    message: 'Esta página no llegó a la edición.',
    back: 'Volver a la portada',
  },

  tags: 'Tecnologías',
};

export const ui: Localized<UiStrings> = { en, es };
