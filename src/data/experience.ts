import type { ExperienceEntry } from '@/types/content';
import type { Localized } from '@/i18n';
import oracle from '@/assets/images/oracle.png';
import banksys from '@/assets/images/banksys.jpg';
import rewardshub from '@/assets/images/rewardshub.png';
import robotTeam from '@/assets/images/iteso-robot-team.jpg';

const oracleLinks = [
  {
    kind: 'live' as const,
    label: 'SQL Developer for VS Code',
    href: 'https://www.oracle.com/database/sqldeveloper/vscode/',
  },
  { kind: 'live' as const, label: 'FreeSQL', href: 'https://freesql.com/' },
  {
    kind: 'article' as const,
    label: 'Base Database Cloud@Customer',
    href: 'https://www.oracle.com/latam/news/announcement/blog/oracle-introduces-base-database-cloud-customer-2026-08-17/',
  },
];

const murcielagoLinks = [
  {
    kind: 'live' as const,
    label: 'Murcielago Software',
    href: 'https://murcielago.software/',
  },
];

const rewardsHubStoreLink = 'https://apps.apple.com/us/app/rewardshub/id6768108963';
const rewardsHubBusinessLink = 'https://apps.apple.com/us/app/rewardshub-for-business/id6780954633';

const researchLinks = [
  { kind: 'repo' as const, label: 'GitHub', href: 'https://github.com/FPSamu/Humanoid' },
  {
    kind: 'video' as const,
    label: 'Demo',
    href: 'https://www.linkedin.com/feed/update/urn:li:activity:7524226138718601216/',
  },
];

const oracleStack = ['Python', 'Java', 'SQL', 'React', 'FastAPI', 'OCI', 'CI/CD', 'Selenium', 'Playwright'];
const bankStack = ['Kotlin', 'Swift', 'TypeScript', 'JavaScript', 'Python', 'Java', 'Rust'];
const hubStack = ['Node.js', 'TypeScript', 'JavaScript', 'Flutter', 'React', 'MongoDB', 'Chart.js'];
const researchStack = ['Python', 'YOLOv8', 'OpenCV', 'PyTorch', 'Unitree SDK', 'NVIDIA Jetson'];

/** Orden tomado de la pestaña "CV Base" del currículum. */
export const experience: Localized<ExperienceEntry[]> = {
  en: [
    {
      slug: 'rewardshub',
      company: 'RewardsHub',
      role: 'Founder · Software Engineer',
      start: '2025',
      end: null,
      detail: 'November 2025 to present',
      summary:
        'A full-stack loyalty platform that I built and operate. I own product, engineering and production end to end, from the backend to the two applications published on the App Store.',
      highlights: [
        'Designed the REST APIs, authentication and transaction tracking in Node.js and TypeScript for more than 500 users and 2,000 transactions across 5+ businesses.',
        'Shipped a consumer iOS application to the App Store, plus a second application for the participating businesses.',
        'Analyzed a client\'s transaction data and built dashboards with Chart.js, which uncovered a bug that registered sales without an active work shift.',
        'Built Apple Wallet and Google Wallet passes that show each customer\'s reward progress in real time.',
      ],
      stack: hubStack,
      links: [
        { kind: 'live', label: 'rewardshub.cloud', href: 'https://rewardshub.cloud/' },
        { kind: 'store', label: 'App Store', href: rewardsHubStoreLink },
        { kind: 'store', label: 'App Store · Business', href: rewardsHubBusinessLink },
      ],
      image: { src: rewardshub, alt: 'Editorial plate for RewardsHub', tone: 'neutral' },
    },
    {
      slug: 'oracle',
      company: 'Oracle',
      role: 'Software Engineer Intern · Full-time',
      start: '2026',
      end: null,
      detail: 'January 2026 to present',
      summary:
        'I build internal tooling, test automation and delivery pipelines for Oracle developer tools used by 1.5 million people.',
      highlights: [
        'Own CI/CD delivery with automated testing and release validation for tools on Oracle Cloud Infrastructure used by 1.5 million users.',
        'Improved the automation frameworks behind SQL Developer, FreeSQL and Base Database Cloud@Customer, raising the test success rate by 30%, cutting execution time and writing more than 400 automated test cases.',
        'Built REST APIs and backend services with FastAPI for developer tools, working with engineering and QA.',
        'Co-developed a VS Code extension with an AI agent for test automation, implementing MCP tools and doubling the supported programming languages.',
      ],
      stack: oracleStack,
      links: oracleLinks,
      image: { src: oracle, alt: 'Editorial plate for the Oracle role', tone: 'neutral' },
    },
    {
      slug: 'murcielago-software',
      company: 'Murciélago Software',
      role: 'Software Engineer · Part-time',
      start: '2026',
      end: null,
      detail: 'July 2026 to present · Remote',
      summary:
        'I work on BankSys, a digital banking platform for financial institutions and cooperatives, with native iOS and Android applications.',
      highlights: [
        'Build real-time SPEI transaction flows integrated with Mexico\'s national payment system, including interbank transfers, service payments and inter-account transfers.',
        'Work under CNBV regulatory requirements, with cryptographic security through HSM-based soft token integration.',
        'Native applications covering account, credit and investment management.',
      ],
      stack: bankStack,
      links: murcielagoLinks,
      image: { src: banksys, alt: 'Editorial plate for BankSys', tone: 'neutral' },
    },
    {
      slug: 'iteso-research',
      company: 'ITESO',
      role: 'Research Assistant · Humanoid robotics',
      start: '2026',
      end: '2026',
      detail: 'August 2026 to December 2026',
      summary:
        'Research on real-time computer vision for humanoid robots, in a university team supervised by Prof. Luis Rizo.',
      highlights: [
        'Built with a university team a real-time person-following system for a Unitree G1 humanoid robot, using Python and YOLOv8-pose for person detection and distance estimation.',
        'Turned body keypoints into walking and turning commands with acceleration limits and a safety watchdog, and validated the system on the real robot.',
        'Solved the integration with the robot\'s offline NVIDIA Jetson, from reading the camera through the robot\'s DDS video service to raising the locomotion state machine.',
      ],
      stack: researchStack,
      links: researchLinks,
      image: {
        src: robotTeam,
        alt: 'The research team with the Unitree G1 humanoid robot at ITESO',
        caption: 'The team with the Unitree G1 at ITESO',
        tone: 'neutral',
        ratio: '3 / 4',
      },
    },
  ],
  es: [
    {
      slug: 'rewardshub',
      company: 'RewardsHub',
      role: 'Fundador · Ingeniero de Software',
      start: '2025',
      end: null,
      detail: 'Noviembre 2025 a la fecha',
      summary:
        'Plataforma de lealtad full-stack que construí y opero. Llevo producto, ingeniería y producción de punta a punta, del backend a las dos aplicaciones publicadas en la App Store.',
      highlights: [
        'Diseñé las APIs REST, la autenticación y el registro de transacciones en Node.js y TypeScript para más de 500 usuarios y 2,000 transacciones en más de 5 negocios.',
        'Publiqué una aplicación de consumo en la App Store, más una segunda aplicación para los negocios afiliados.',
        'Analicé los datos de transacciones de un cliente y construí dashboards con Chart.js, lo que reveló un error que registraba ventas sin un turno de trabajo activo.',
        'Construí pases de Apple Wallet y Google Wallet que muestran el progreso de recompensas de cada cliente en tiempo real.',
      ],
      stack: hubStack,
      links: [
        { kind: 'live', label: 'rewardshub.cloud', href: 'https://rewardshub.cloud/' },
        { kind: 'store', label: 'App Store', href: rewardsHubStoreLink },
        { kind: 'store', label: 'App Store · Negocios', href: rewardsHubBusinessLink },
      ],
      image: { src: rewardshub, alt: 'Lámina editorial de RewardsHub', tone: 'neutral' },
    },
    {
      slug: 'oracle',
      company: 'Oracle',
      role: 'Ingeniero de Software Intern · Tiempo completo',
      start: '2026',
      end: null,
      detail: 'Enero 2026 a la fecha',
      summary:
        'Construyo herramientas internas, automatización de pruebas y pipelines de entrega para herramientas de desarrollo de Oracle que usan 1.5 millones de personas.',
      highlights: [
        'Soy responsable de la entrega CI/CD con pruebas automatizadas y validación de releases para herramientas en Oracle Cloud Infrastructure usadas por 1.5 millones de usuarios.',
        'Mejoré los frameworks de automatización de SQL Developer, FreeSQL y Base Database Cloud@Customer, subiendo la tasa de éxito de las pruebas un 30 %, reduciendo el tiempo de ejecución y escribiendo más de 400 casos de prueba automatizados.',
        'Construí APIs REST y servicios backend con FastAPI para herramientas de desarrollo, junto con los equipos de ingeniería y QA.',
        'Co-desarrollé una extensión de VS Code con un agente de IA para automatización de pruebas, implementando herramientas MCP y duplicando los lenguajes de programación soportados.',
      ],
      stack: oracleStack,
      links: [
        {
          kind: 'live',
          label: 'SQL Developer para VS Code',
          href: 'https://www.oracle.com/database/sqldeveloper/vscode/',
        },
        { kind: 'live', label: 'FreeSQL', href: 'https://freesql.com/' },
        {
          kind: 'article',
          label: 'Base Database Cloud@Customer',
          href: 'https://www.oracle.com/latam/news/announcement/blog/oracle-introduces-base-database-cloud-customer-2026-08-17/',
        },
      ],
      image: { src: oracle, alt: 'Lámina editorial de la etapa en Oracle', tone: 'neutral' },
    },
    {
      slug: 'murcielago-software',
      company: 'Murciélago Software',
      role: 'Ingeniero de Software · Medio tiempo',
      start: '2026',
      end: null,
      detail: 'Julio 2026 a la fecha · Remoto',
      summary:
        'Desarrollo BankSys, una plataforma de banca digital para instituciones financieras y cooperativas, con aplicaciones nativas de iOS y Android.',
      highlights: [
        'Construyo flujos transaccionales SPEI en tiempo real integrados con el sistema de pagos nacional de México, incluyendo transferencias interbancarias, pago de servicios y traspasos entre cuentas.',
        'Trabajo bajo requisitos regulatorios de la CNBV, con seguridad criptográfica mediante token suave basado en HSM.',
        'Aplicaciones nativas para la gestión de cuentas, crédito e inversión.',
      ],
      stack: bankStack,
      links: murcielagoLinks,
      image: { src: banksys, alt: 'Lámina editorial de BankSys', tone: 'neutral' },
    },
    {
      slug: 'iteso-research',
      company: 'ITESO',
      role: 'Asistente de Investigación · Robótica humanoide',
      start: '2026',
      end: '2026',
      detail: 'Agosto 2026 a diciembre 2026',
      summary:
        'Investigación en visión por computadora en tiempo real para robots humanoides, en un equipo universitario supervisado por el Prof. Luis Rizo.',
      highlights: [
        'Construí con un equipo universitario un sistema de seguimiento de personas en tiempo real para un robot humanoide Unitree G1, usando Python y YOLOv8-pose para detectar a la persona y estimar su distancia.',
        'Convertí los puntos clave del cuerpo en comandos de caminar y girar con límites de aceleración y un watchdog de seguridad, y validé el sistema en el robot real.',
        'Resolví la integración con la NVIDIA Jetson del robot, que no tiene internet, desde leer la cámara por el servicio de video DDS del robot hasta activar la máquina de estados de locomoción.',
      ],
      stack: researchStack,
      links: researchLinks,
      image: {
        src: robotTeam,
        alt: 'El equipo de investigación con el robot humanoide Unitree G1 en el ITESO',
        caption: 'El equipo con el Unitree G1 en el ITESO',
        tone: 'neutral',
        ratio: '3 / 4',
      },
    },
  ],
};
