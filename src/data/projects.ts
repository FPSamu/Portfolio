import type { Project } from '@/types/content';
import type { Lang, Localized } from '@/i18n';
import sportspredict from '@/assets/images/sportspredict.png';
import pia from '@/assets/images/pia.jpeg';

const piaStack = [
  'TypeScript',
  'JavaScript',
  'React Native',
  'React',
  'Node.js',
  'Python',
  'MongoDB',
  'PostgreSQL',
];

const sportsStack = [
  'Python',
  'NumPy',
  'MongoDB',
  'Dgraph',
  'Cassandra',
  'Node.js',
  'TypeScript',
  'JavaScript',
];

/**
 * Proyectos propios y académicos. El trabajo hecho para empresas vive en
 * `experience.ts` y no se repite aquí.
 */
export const projects: Localized<Project[]> = {
  en: [
    {
      slug: 'pia-personal-income-assistant',
      kicker: 'Cross-platform product',
      title: 'PIA · Personal Income Assistant',
      summary:
        'A budgeting and personal finance tracking application, used by more than 50 people.',
      body: [
        'PIA started from a domestic problem: tracking personal spending in a spreadsheet works right up until you stop updating it. I built a cross-platform application that records the transaction on the spot, with the least possible friction.',
        'The interesting part was synchronisation. Keeping categories and transactions consistent between the device and the server, without forcing the user to wait on the network, meant resolving write ordering and conflicts locally before uploading anything.',
      ],
      year: '2025',
      role: 'Software Engineer',
      stack: piaStack,
      visibility: 'private',
      featured: true,
      links: [],
      image: {
        src: pia,
        alt: 'PIA running on a phone',
        tone: 'neutral',
        fit: 'contain',
        ratio: '1 / 1',
      },
      metrics: [
        { label: 'Users', value: '50+' },
        { label: 'Development', value: '4 months' },
        { label: 'Data engines', value: '2' },
      ],
    },
    {
      slug: 'sportspredict',
      kicker: 'Full-stack · Machine learning',
      title: 'SportsPredict',
      summary:
        'A web application for real-time soccer data analysis and predictive modelling of match events.',
      body: [
        'The challenge was not the model, it was the shape of the data. Match statistics, the relationships between players and teams, and the live event stream all have very different structures, and forcing them into a single database made them slow or awkward to query.',
        'I designed storage across three engines: MongoDB for match documents, Dgraph for the relationship graph and Cassandra for the event time series. On top of that, NumPy computes the probabilities that feed the predictions, with third-party APIs as the live data source.',
      ],
      year: '2024-2025',
      role: 'Software Engineer',
      stack: sportsStack,
      visibility: 'private',
      featured: true,
      links: [],
      image: { src: sportspredict, alt: 'Editorial plate for SportsPredict', tone: 'neutral' },
      metrics: [
        { label: 'Data engines', value: '3' },
        { label: 'Development', value: '12 months' },
      ],
    },
  ],
  es: [
    {
      slug: 'pia-personal-income-assistant',
      kicker: 'Producto multiplataforma',
      title: 'PIA · Personal Income Assistant',
      summary:
        'Aplicación de presupuesto y seguimiento financiero personal, usada por más de 50 personas.',
      body: [
        'PIA nació de un problema doméstico: llevar el gasto personal en una hoja de cálculo funciona hasta que dejas de actualizarla. Construí una aplicación multiplataforma que registrara el movimiento en el momento, con la fricción mínima.',
        'La parte interesante fue la sincronización. Mantener las categorías y los movimientos coherentes entre el dispositivo y el servidor, sin obligar al usuario a esperar por la red, exigió resolver el orden de escritura y los conflictos en local antes de subir nada.',
      ],
      year: '2025',
      role: 'Ingeniero de Software',
      stack: piaStack,
      visibility: 'private',
      featured: true,
      links: [],
      image: {
        src: pia,
        alt: 'PIA funcionando en un teléfono',
        tone: 'neutral',
        fit: 'contain',
        ratio: '1 / 1',
      },
      metrics: [
        { label: 'Usuarios', value: '50+' },
        { label: 'Desarrollo', value: '4 meses' },
        { label: 'Motores de datos', value: '2' },
      ],
    },
    {
      slug: 'sportspredict',
      kicker: 'Full-stack · Aprendizaje automático',
      title: 'SportsPredict',
      summary:
        'Aplicación web para el análisis en tiempo real de datos de fútbol y el modelado predictivo de eventos de partido.',
      body: [
        'El reto no era el modelo, era la forma de los datos. Las estadísticas de partido, las relaciones entre jugadores y equipos, y el flujo de eventos en vivo tienen estructuras muy distintas, y forzarlas a una sola base de datos las volvía lentas o incómodas de consultar.',
        'Diseñé un almacenamiento con tres motores: MongoDB para los documentos de partido, Dgraph para el grafo de relaciones y Cassandra para la serie temporal de eventos. Sobre eso, NumPy calcula las probabilidades que alimentan las predicciones, integrando APIs de terceros como fuente de datos en vivo.',
      ],
      year: '2024-2025',
      role: 'Ingeniero de Software',
      stack: sportsStack,
      visibility: 'private',
      featured: true,
      links: [],
      image: { src: sportspredict, alt: 'Lámina editorial de SportsPredict', tone: 'neutral' },
      metrics: [
        { label: 'Motores de datos', value: '3' },
        { label: 'Desarrollo', value: '12 meses' },
      ],
    },
  ],
};

export const featuredProjects = (lang: Lang) => projects[lang].filter((p) => p.featured);
export const indexProjects = (lang: Lang) => projects[lang].filter((p) => !p.featured);

export const getProjectBySlug = (lang: Lang, slug: string) =>
  projects[lang].find((project) => project.slug === slug);
