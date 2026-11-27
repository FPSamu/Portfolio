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
        'A budgeting and personal finance app with AI saving recommendations, launched on the App Store in 2026 and used by more than 50 people.',
      body: [
        'PIA started from a domestic problem: tracking personal spending in a spreadsheet works right up until you stop updating it. I built a cross-platform application that records the transaction on the spot, with the least possible friction.',
        'The interesting part was synchronisation. Keeping categories and transactions consistent between the device and the server, without forcing the user to wait on the network, meant resolving write ordering and conflicts locally before uploading anything.',
      ],
      year: '2025-2026',
      role: 'Software Engineer',
      stack: piaStack,
      visibility: 'public',
      featured: true,
      links: [
        {
          kind: 'store',
          label: 'App Store',
          href: 'https://apps.apple.com/us/app/pia-personal-finance/id6818041952',
        },
      ],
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
    {
      slug: 'unitree-person-following',
      kicker: 'Robotics · Computer vision',
      title: 'Unitree G1 Person Following',
      summary:
        'A real-time computer vision system that lets a Unitree G1 humanoid robot detect, track and follow a person.',
      body: [
        'The goal was easy to say and hard to do. Make a humanoid robot walk with a person using only a camera. YOLOv8-pose finds the person and their shoulders in every frame. The shoulder width works as a distance estimate and the midpoint tells the robot which way to turn.',
        'Most of the work happened on real hardware. The onboard Jetson has no internet, the robot camera is locked by a factory service and the locomotion controller ignores commands until it is raised step by step. Every fix is documented in the repository, together with the safety layer. Dry run by default, a watchdog that stops the robot when it loses the person, and acceleration limits on every command.',
      ],
      year: '2026',
      role: 'Software Engineer',
      org: 'ITESO · Team project',
      stack: ['Python', 'YOLOv8', 'OpenCV', 'PyTorch', 'Unitree SDK', 'NVIDIA Jetson'],
      visibility: 'open-source',
      links: [{ kind: 'repo', label: 'GitHub', href: 'https://github.com/FPSamu/Humanoid' }],
      metrics: [
        { label: 'Robot', value: 'Unitree G1' },
        { label: 'Detection', value: 'Real time' },
      ],
    },
    {
      slug: 'greeniteso',
      kicker: 'Web platform · Capstone',
      title: 'GreenITESO',
      summary:
        'A platform that promotes sustainable habits in the ITESO community, built by an 18-person team.',
      body: [
        'GreenITESO is the capstone project of my degree, built by a team of 18 people. As a software engineer on the team I helped define the system architecture and the technical decisions for a React and FastAPI stack.',
      ],
      year: '2026',
      role: 'Software Engineer',
      org: 'ITESO · Capstone',
      stack: ['React', 'FastAPI'],
      visibility: 'private',
      links: [],
      metrics: [{ label: 'Team', value: '18 people' }],
    },
    {
      slug: 'nuts-language-model',
      kicker: 'Machine learning',
      title: 'N.U.T.S. · A language model from scratch',
      summary:
        'A language model built from scratch in Python, to understand how LLMs work end to end.',
      body: [
        'N.U.T.S. (Neural Understanding & Text Synthesizer) is how I am learning the inner workings of large language models, by building one myself instead of only calling an API.',
        'The plan is to host it on AWS and reuse it in a chatbot and in the humanoid robot project.',
      ],
      year: '2026',
      role: 'Software Engineer',
      stack: ['Python', 'AWS'],
      visibility: 'open-source',
      links: [{ kind: 'repo', label: 'GitHub', href: 'https://github.com/FPSamu/NUTS' }],
    },
    {
      slug: 'scalable-cloud-architecture',
      kicker: 'Cloud · Infrastructure',
      title: 'Scalable Cloud Architecture',
      summary:
        'A scalable cloud architecture on AWS with load balancing and container orchestration.',
      body: [
        'A course project at ITESO to design and deploy infrastructure that grows with its traffic. The infrastructure is defined as code with Terraform, the services run on Kubernetes and load balancers spread the traffic between them.',
      ],
      year: '2026',
      role: 'Software Engineer',
      org: 'ITESO',
      stack: ['AWS', 'Terraform', 'Kubernetes', 'Docker'],
      visibility: 'private',
      links: [],
    },
    {
      slug: 'guadalajara-flood-simulation',
      kicker: 'Simulation · Agent-based model',
      title: 'Guadalajara Urban Flood Simulation',
      summary:
        'An agent-based model of urban flooding in Guadalajara caused by clogged storm drains. Accepted to present at GAMA Days.',
      body: [
        'A team model built in GAMA that simulates how clogged storm drains turn rain into street flooding across Guadalajara. The work was accepted to be presented at GAMA Days.',
      ],
      year: '2026',
      role: 'Software Engineer',
      org: 'ITESO · Team project',
      stack: ['GAMA', 'GAML'],
      visibility: 'private',
      links: [],
    },
  ],
  es: [
    {
      slug: 'pia-personal-income-assistant',
      kicker: 'Producto multiplataforma',
      title: 'PIA · Personal Income Assistant',
      summary:
        'Aplicación de presupuesto y finanzas personales con recomendaciones de ahorro con IA, lanzada en la App Store en 2026 y usada por más de 50 personas.',
      body: [
        'PIA nació de un problema doméstico: llevar el gasto personal en una hoja de cálculo funciona hasta que dejas de actualizarla. Construí una aplicación multiplataforma que registrara el movimiento en el momento, con la fricción mínima.',
        'La parte interesante fue la sincronización. Mantener las categorías y los movimientos coherentes entre el dispositivo y el servidor, sin obligar al usuario a esperar por la red, exigió resolver el orden de escritura y los conflictos en local antes de subir nada.',
      ],
      year: '2025-2026',
      role: 'Ingeniero de Software',
      stack: piaStack,
      visibility: 'public',
      featured: true,
      links: [
        {
          kind: 'store',
          label: 'App Store',
          href: 'https://apps.apple.com/us/app/pia-personal-finance/id6818041952',
        },
      ],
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
    {
      slug: 'unitree-person-following',
      kicker: 'Robótica · Visión por computadora',
      title: 'Unitree G1 Person Following',
      summary:
        'Sistema de visión por computadora en tiempo real que permite a un robot humanoide Unitree G1 detectar, rastrear y seguir a una persona.',
      body: [
        'La meta era fácil de decir y difícil de lograr. Hacer que un robot humanoide camine junto a una persona usando solo una cámara. YOLOv8-pose encuentra a la persona y sus hombros en cada fotograma. El ancho de los hombros sirve para estimar la distancia y el punto medio le dice al robot hacia dónde girar.',
        'Casi todo el trabajo fue sobre hardware real. La Jetson del robot no tiene internet, la cámara está ocupada por un servicio de fábrica y el controlador de locomoción ignora los comandos hasta que se activa paso a paso. Cada solución está documentada en el repositorio, junto con la capa de seguridad. Modo de prueba por defecto, un watchdog que detiene al robot cuando pierde a la persona y límites de aceleración en cada comando.',
      ],
      year: '2026',
      role: 'Ingeniero de Software',
      org: 'ITESO · Proyecto en equipo',
      stack: ['Python', 'YOLOv8', 'OpenCV', 'PyTorch', 'Unitree SDK', 'NVIDIA Jetson'],
      visibility: 'open-source',
      links: [{ kind: 'repo', label: 'GitHub', href: 'https://github.com/FPSamu/Humanoid' }],
      metrics: [
        { label: 'Robot', value: 'Unitree G1' },
        { label: 'Detección', value: 'Tiempo real' },
      ],
    },
    {
      slug: 'greeniteso',
      kicker: 'Plataforma web · Proyecto integrador',
      title: 'GreenITESO',
      summary:
        'Plataforma que promueve hábitos sustentables en la comunidad ITESO, construida por un equipo de 18 personas.',
      body: [
        'GreenITESO es el proyecto integrador de mi carrera, construido por un equipo de 18 personas. Como ingeniero de software del equipo ayudé a definir la arquitectura del sistema y las decisiones técnicas para un stack de React y FastAPI.',
      ],
      year: '2026',
      role: 'Ingeniero de Software',
      org: 'ITESO · Proyecto integrador',
      stack: ['React', 'FastAPI'],
      visibility: 'private',
      links: [],
      metrics: [{ label: 'Equipo', value: '18 personas' }],
    },
    {
      slug: 'nuts-language-model',
      kicker: 'Aprendizaje automático',
      title: 'N.U.T.S. · Un modelo de lenguaje desde cero',
      summary:
        'Modelo de lenguaje construido desde cero en Python, para entender cómo funcionan los LLM de principio a fin.',
      body: [
        'N.U.T.S. (Neural Understanding & Text Synthesizer) es mi forma de aprender cómo funcionan por dentro los modelos de lenguaje, construyendo uno yo mismo en lugar de solo llamar a una API.',
        'El plan es alojarlo en AWS y reutilizarlo en un chatbot y en el proyecto del robot humanoide.',
      ],
      year: '2026',
      role: 'Ingeniero de Software',
      stack: ['Python', 'AWS'],
      visibility: 'open-source',
      links: [{ kind: 'repo', label: 'GitHub', href: 'https://github.com/FPSamu/NUTS' }],
    },
    {
      slug: 'scalable-cloud-architecture',
      kicker: 'Nube · Infraestructura',
      title: 'Scalable Cloud Architecture',
      summary:
        'Arquitectura escalable en AWS con balanceo de carga y orquestación de contenedores.',
      body: [
        'Proyecto de curso en el ITESO para diseñar y desplegar infraestructura que crece con el tráfico. La infraestructura está definida como código con Terraform, los servicios corren en Kubernetes y los balanceadores reparten el tráfico entre ellos.',
      ],
      year: '2026',
      role: 'Ingeniero de Software',
      org: 'ITESO',
      stack: ['AWS', 'Terraform', 'Kubernetes', 'Docker'],
      visibility: 'private',
      links: [],
    },
    {
      slug: 'guadalajara-flood-simulation',
      kicker: 'Simulación · Modelo basado en agentes',
      title: 'Simulación de inundaciones en Guadalajara',
      summary:
        'Modelo basado en agentes de las inundaciones urbanas en Guadalajara causadas por coladeras tapadas. Aceptado para presentarse en GAMA Days.',
      body: [
        'Modelo en equipo hecho en GAMA que simula cómo las coladeras tapadas convierten la lluvia en calles inundadas en Guadalajara. El trabajo fue aceptado para presentarse en GAMA Days.',
      ],
      year: '2026',
      role: 'Ingeniero de Software',
      org: 'ITESO · Proyecto en equipo',
      stack: ['GAMA', 'GAML'],
      visibility: 'private',
      links: [],
    },
  ],
};

export const featuredProjects = (lang: Lang) => projects[lang].filter((p) => p.featured);
export const indexProjects = (lang: Lang) => projects[lang].filter((p) => !p.featured);

export const getProjectBySlug = (lang: Lang, slug: string) =>
  projects[lang].find((project) => project.slug === slug);
