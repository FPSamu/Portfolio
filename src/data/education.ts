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
      detail: 'August 2023 to December 2026 (expected)',
      summary: 'Currently in my final year. Graduation expected in December 2026.',
      links: itesoLinks,
      image: { src: iteso, alt: 'Editorial plate for the ITESO degree', tone: 'neutral' },
    },
    {
      slug: 'asociacion-estudiantes',
      institution: 'Bachillerato Tecnológico de El Grullo',
      credential: 'Student Association President',
      start: '2022',
      end: '2023',
      detail: 'August 2022 to July 2023',
      summary:
        'Elected by the student body. I coordinated 5 working teams and organised more than 15 sports and cultural events for over 300 students, managing a budget above 50,000 MXN.',
      links: btgLinks,
      image: { src: btg, alt: 'Editorial plate for the ITESO degree', tone: 'neutral' },
    },
  ],
  es: [
    {
      slug: 'iteso',
      institution: 'ITESO · Universidad Jesuita de Guadalajara',
      credential: 'Ingeniería en Software',
      start: '2023',
      end: '2026',
      detail: 'Agosto 2023 a diciembre 2026 (previsto)',
      summary: 'Cursando el último año. Titulación prevista para diciembre de 2026.',
      links: itesoLinks,
      image: { src: iteso, alt: 'Lámina editorial de la formación en ITESO', tone: 'neutral' },
    },
    {
      slug: 'asociacion-estudiantes',
      institution: 'Bachillerato Tecnológico de El Grullo',
      credential: 'Presidente de la Asociación de Estudiantes',
      start: '2022',
      end: '2023',
      detail: 'Agosto 2022 a julio 2023',
      summary:
        'Elegido por el alumnado. Coordiné 5 equipos de trabajo y organicé más de 15 eventos deportivos y culturales para más de 300 estudiantes, administrando un presupuesto superior a 50 000 MXN.',
      links: btgLinks,
      image: { src: btg, alt: 'Editorial plate for the ITESO degree', tone: 'neutral' },
    },
  ],
};
