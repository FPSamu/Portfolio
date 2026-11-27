import type { ExperienceEntry } from '@/types/content';
import type { Localized } from '@/i18n';
import oracle from '@/assets/images/oracle.png';
import banksys from '@/assets/images/banksys.jpg';
import rewardshub from '@/assets/images/rewardshub.png';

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

const rewardsHubLinks = [
  { kind: 'live' as const, label: 'rewardshub.cloud', href: 'https://rewardshub.cloud/' },
  {
    kind: 'store' as const,
    label: 'App Store',
    href: 'https://apps.apple.com/us/app/rewardshub/id6768108963',
  },
  {
    kind: 'store' as const,
    label: 'App Store · Business',
    href: 'https://apps.apple.com/us/app/rewardshub-for-business/id6780954633',
  },
];

const oracleStack = ['Python', 'Java', 'SQL', 'React', 'FastAPI', 'OCI', 'Selenium', 'Playwright'];
const bankStack = ['Kotlin', 'Swift', 'TypeScript', 'JavaScript', 'Python', 'Java', 'Rust'];
const hubStack = ['Node.js', 'TypeScript', 'JavaScript', 'Flutter', 'React', 'MongoDB'];

export const experience: Localized<ExperienceEntry[]> = {
  en: [
    {
      slug: 'oracle',
      company: 'Oracle',
      role: 'Software Engineering · Full-time internship',
      start: '2026',
      end: null,
      detail: 'January 2026 to present',
      summary:
        'I build internal AI tooling for development and test automation across Oracle database products.',
      highlights: [
        'Co-developed a VS Code extension with an AI agent for test development and automation. Implemented MCP tools, improved RAG context capabilities and doubled the number of supported programming languages.',
        'Built AI-assisted evaluation pipelines for code review, error classification and report analysis.',
        'Improved the automation frameworks that test tools used by 1.5 million developers, including SQL Developer, FreeSQL and Base Database Cloud@Customer, raising the test success rate by 30% and cutting execution time.',
        'Authored more than 200 automated test cases.',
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
      detail: 'July 2026 to present',
      summary:
        'I work on BankSys, a digital banking platform for financial institutions and cooperatives, with native iOS and Android applications.',
      highlights: [
        'Native applications covering account, credit and investment management.',
        'Real-time transaction flows: SPEI interbank transfers, service payments and inter-account transfers, integrated directly with Mexico’s national payment system.',
        'Development under regulated financial requirements (CNBV compliance) with cryptographic security through HSM-based soft token integration.',
        'Built task automation tools using agentic AI.',
      ],
      stack: bankStack,
      links: murcielagoLinks,
      image: { src: banksys, alt: 'Editorial plate for BankSys', tone: 'neutral' },
    },
    {
      slug: 'rewardshub',
      company: 'RewardsHub',
      role: 'Founder · Software Engineer',
      start: '2025',
      end: null,
      detail: 'November 2025 to present',
      summary:
        'A full-stack loyalty platform. I own product and engineering end to end, from the backend to the two applications published on the App Store.',
      highlights: [
        'Shipped a consumer iOS application to the App Store, plus a second application for the participating businesses.',
        'More than 450 active users and 1,000 transactions across 5+ businesses.',
        'Built Apple Wallet and Google Wallet passes that show each customer\'s reward progress in real time.',
        'I lead the product, engineering and client feedback loops across several businesses to improve adoption and usability.',
      ],
      stack: hubStack,
      links: rewardsHubLinks,
      image: { src: rewardshub, alt: 'Editorial plate for RewardsHub', tone: 'neutral' },
    },
  ],
  es: [
    {
      slug: 'oracle',
      company: 'Oracle',
      role: 'Software Engineering · Prácticas de tiempo completo',
      start: '2026',
      end: null,
      detail: 'Enero 2026 a la fecha',
      summary:
        'Construyo herramientas internas con IA para el desarrollo y la automatización de pruebas sobre los productos de base de datos de Oracle.',
      highlights: [
        'Co-desarrollé una extensión de VS Code con un agente de IA para desarrollo y automatización de pruebas. Implementé herramientas MCP, mejoré las capacidades de contexto RAG y dupliqué los lenguajes de programación soportados.',
        'Construí pipelines de evaluación asistida por IA para revisión de código, clasificación de errores y análisis de reportes.',
        'Mejoré los frameworks de automatización que prueban herramientas usadas por 1.5 millones de desarrolladores, entre ellas SQL Developer, FreeSQL y Base Database Cloud@Customer, subiendo la tasa de éxito de las pruebas un 30 % y reduciendo el tiempo de ejecución.',
        'Escribí más de 200 casos de prueba automatizados.',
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
      detail: 'Julio 2026 a la fecha',
      summary:
        'Desarrollo BankSys, una plataforma de banca digital para instituciones financieras y cooperativas, con aplicaciones nativas de iOS y Android.',
      highlights: [
        'Aplicaciones nativas para la gestión de cuentas, crédito e inversión.',
        'Flujos transaccionales en tiempo real: transferencias interbancarias SPEI, pago de servicios y traspasos entre cuentas, integrados directamente con el sistema de pagos nacional de México.',
        'Desarrollo bajo requisitos regulatorios (cumplimiento CNBV) con seguridad criptográfica mediante token suave basado en HSM.',
        'Construí herramientas de automatización de tareas con IA agéntica.',
      ],
      stack: bankStack,
      links: murcielagoLinks,
      image: { src: banksys, alt: 'Lámina editorial de BankSys', tone: 'neutral' },
    },
    {
      slug: 'rewardshub',
      company: 'RewardsHub',
      role: 'Fundador · Ingeniero de Software',
      start: '2025',
      end: null,
      detail: 'Noviembre 2025 a la fecha',
      summary:
        'Plataforma de lealtad full-stack. Llevo producto e ingeniería de punta a punta, del backend a las dos aplicaciones publicadas en la App Store.',
      highlights: [
        'Publiqué una aplicación de consumo en la App Store, más una segunda aplicación para los negocios afiliados.',
        'Más de 450 usuarios activos y 1,000 transacciones en más de 5 negocios.',
        'Construí pases de Apple Wallet y Google Wallet que muestran el progreso de recompensas de cada cliente en tiempo real.',
        'Dirijo el ciclo de producto, ingeniería y retroalimentación con varios negocios clientes para mejorar la adopción y la usabilidad.',
      ],
      stack: hubStack,
      links: [
        { kind: 'live', label: 'rewardshub.cloud', href: 'https://rewardshub.cloud/' },
        {
          kind: 'store',
          label: 'App Store',
          href: 'https://apps.apple.com/us/app/rewardshub/id6768108963',
        },
        {
          kind: 'store',
          label: 'App Store · Negocios',
          href: 'https://apps.apple.com/us/app/rewardshub-for-business/id6780954633',
        },
      ],
      image: { src: rewardshub, alt: 'Lámina editorial de RewardsHub', tone: 'neutral' },
    },
  ],
};
