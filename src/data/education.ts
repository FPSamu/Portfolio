import type { EducationEntry } from '@/types/content';
import type { Localized } from '@/i18n';
import btg from '@/assets/images/btg.jpeg';
import iteso from '@/assets/images/iteso.jpg';

const itesoLinks = [
  {
    kind: 'live' as const,
    label: 'ITESO',
    href: 'https://www.iteso.mx/',
  }
]
const btgLinks = [
  {
    kind: 'live' as const,
    label: 'Bachillerato Tecnológico de El Grullo',
    href: 'https://www.facebook.com/p/Bachillerato-Tecnol%C3%B3gico-de-El-Grullo-100064174021706/',
  }
]

export const education: Localized<EducationEntry[]> = {
  en: [
    {
      slug: 'iteso',
      institution: 'ITESO · Jesuit University of Guadalajara',
      credential: 'B.S. Software Engineering',
      start: '2023',
      end: '2026',
      detail: 'August 2023 to December 2026',
      summary:
        'GPA 9.3/10. Software engineer on GreenITESO (18-person team), research assistant on the Unitree humanoid robot project and presenter at GAMA Days.',
      links: itesoLinks,
      image: { src: iteso, alt: 'Editorial plate for the ITESO degree', tone: 'neutral' },
    },
    {
      slug: 'asociacion-estudiantes',
      institution: 'Bachillerato Tecnológico de El Grullo',
      credential: 'High School Diploma · Informatics',
      start: '2020',
      end: '2023',
      detail: 'August 2020 to June 2023',
      summary:
        'Student Association President (2022 to 2023), elected by the student body. I coordinated 5 working teams and organised more than 15 sports and cultural events for over 300 students, managing a budget above 50,000 MXN.',
      links: btgLinks,
      image: { src: btg, alt: 'Editorial plate for Bachillerato Tecnológico de El Grullo', tone: 'neutral' },
    },
  ],
  es: [
    {
      slug: 'iteso',
      institution: 'ITESO · Universidad Jesuita de Guadalajara',
      credential: 'Ingeniería en Software',
      start: '2023',
      end: '2026',
      detail: 'Agosto 2023 a diciembre 2026',
      summary:
        'Promedio 9.3/10. Ingeniero de software en GreenITESO (equipo de 18 personas), asistente de investigación en el proyecto del robot humanoide Unitree y ponente en GAMA Days.',
      links: itesoLinks,
      image: { src: iteso, alt: 'Lámina editorial de la formación en ITESO', tone: 'neutral' },
    },
    {
      slug: 'asociacion-estudiantes',
      institution: 'Bachillerato Tecnológico de El Grullo',
      credential: 'Bachillerato Tecnológico · Informática',
      start: '2020',
      end: '2023',
      detail: 'Agosto 2020 a junio 2023',
      summary:
        'Presidente de la Asociación de Estudiantes (2022 a 2023), elegido por el alumnado. Coordiné 5 equipos de trabajo y organicé más de 15 eventos deportivos y culturales para más de 300 estudiantes, administrando un presupuesto superior a 50 000 MXN.',
      links: btgLinks,
      image: { src: btg, alt: 'Lámina editorial del Bachillerato Tecnológico de El Grullo', tone: 'neutral' },
    },
  ],
};
