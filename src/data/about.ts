import type { Localized } from '@/i18n';

export interface AboutContent {
  paragraphs: string[];
  principles: string[];
}

export const about: Localized<AboutContent> = {
  en: {
    paragraphs: [
      'I am a software engineer and I finish my degree at ITESO in December 2026. I did not wait to graduate before starting to work: since 2025 I have been writing code that other people use every day.',
      'Today my time is split across three fronts. At Oracle I build internal AI tooling, a VS Code extension with an agent for test development and automation, on top of products used by a million and a half developers. At Murciélago Software I develop native digital banking applications, with everything that working under financial regulation and real-time SPEI transfers implies. In parallel I maintain RewardsHub, the loyalty platform I founded, whose two applications are published on the App Store.',
      'I have not committed to a single layer or a single language. I have written AI agents in Python, native applications in Kotlin and Swift, services in Node and queries across three different data engines; what hooks me in every case is understanding the whole problem before writing the first line. I am looking to join a team where I can learn from people with more craft than me and contribute from day one.',
    ],
    principles: [
      'Measure before optimising, always.',
      'Code nobody else understands is not finished yet.',
      'I ask early instead of getting stuck in silence.',
    ],
  },
  es: {
    paragraphs: [
      'Soy ingeniero de software y termino la carrera en el ITESO en diciembre de 2026. No he esperado a titularme para trabajar: llevo desde 2025 escribiendo código que otras personas usan todos los días.',
      'Hoy reparto mi tiempo entre tres frentes. En Oracle construyo herramientas internas con IA, una extensión de VS Code con un agente para desarrollo y automatización de pruebas, sobre productos que usan un millón y medio de desarrolladores. En Murciélago Software desarrollo aplicaciones nativas de banca digital, con todo lo que implica trabajar bajo regulación financiera y transferencias SPEI en tiempo real. Y en paralelo mantengo RewardsHub, la plataforma de lealtad que fundé y cuyas dos aplicaciones están publicadas en la App Store.',
      'No me he casado con una capa ni con un lenguaje. He escrito agentes de IA en Python, aplicaciones nativas en Kotlin y Swift, servicios en Node y consultas sobre tres motores de datos distintos; lo que me engancha en todos los casos es entender el problema completo antes de escribir la primera línea. Busco incorporarme a un equipo donde pueda aprender de gente con más oficio que yo y aportar desde el primer día.',
    ],
    principles: [
      'Medir antes de optimizar, siempre.',
      'El código que otro no entiende todavía no está terminado.',
      'Pregunto pronto en vez de atascarme en silencio.',
    ],
  },
};
