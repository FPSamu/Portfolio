import type { Localized } from '@/i18n';

export interface AboutContent {
  paragraphs: string[];
  principles: string[];
}

export const about: Localized<AboutContent> = {
  en: {
    paragraphs: [
      'I am a software engineer and I graduated from ITESO in December 2026 with a 9.3/10 GPA. I did not wait for my degree to start working. Since 2024 I have been writing code that other people use every day.',
      'Today my time is split across several fronts. At Oracle I build internal AI tooling, including a VS Code extension I co-developed with an agent for test development and automation, on top of products used by a million and a half developers. At Murciélago Software I develop native digital banking applications, with everything that working under financial regulation and real-time SPEI transfers implies. In parallel I maintain RewardsHub, the loyalty platform I founded, whose two applications are published on the App Store. And at ITESO I worked as a research assistant on a humanoid robot that follows a person using computer vision.',
      'I have not committed to a single layer or a single language. I have written AI agents in Python, native applications in Kotlin and Swift, services in Node and queries across three different data engines; what hooks me in every case is understanding the whole problem before writing the first line. I am looking to join a team where I can learn from people with more craft than me and contribute from day one. I hold Italian citizenship, so I can work anywhere in the EU, EEA and Switzerland without a visa, and I am available from January 2027.',
    ],
    principles: [
      'Measure before optimising, always.',
      'Code nobody else understands is not finished yet.',
      'I ask early instead of getting stuck in silence.',
    ],
  },
  es: {
    paragraphs: [
      'Soy ingeniero de software y egresé del ITESO en diciembre de 2026 con promedio de 9.3/10. No esperé a terminar la carrera para trabajar. Desde 2024 escribo código que otras personas usan todos los días.',
      'Hoy reparto mi tiempo entre varios frentes. En Oracle construyo herramientas internas con IA, entre ellas una extensión de VS Code que co-desarrollé con un agente para desarrollo y automatización de pruebas, sobre productos que usan un millón y medio de desarrolladores. En Murciélago Software desarrollo aplicaciones nativas de banca digital, con todo lo que implica trabajar bajo regulación financiera y transferencias SPEI en tiempo real. Y en paralelo mantengo RewardsHub, la plataforma de lealtad que fundé y cuyas dos aplicaciones están publicadas en la App Store. Y en el ITESO trabajé como asistente de investigación en un robot humanoide que sigue a una persona con visión por computadora.',
      'No me he casado con una capa ni con un lenguaje. He escrito agentes de IA en Python, aplicaciones nativas en Kotlin y Swift, servicios en Node y consultas sobre tres motores de datos distintos; lo que me engancha en todos los casos es entender el problema completo antes de escribir la primera línea. Busco incorporarme a un equipo donde pueda aprender de gente con más oficio que yo y aportar desde el primer día. Tengo ciudadanía italiana, así que puedo trabajar en cualquier país de la UE, el EEE y Suiza sin visa, y estoy disponible desde enero de 2027.',
    ],
    principles: [
      'Medir antes de optimizar, siempre.',
      'El código que otro no entiende todavía no está terminado.',
      'Pregunto pronto en vez de atascarme en silencio.',
    ],
  },
};
