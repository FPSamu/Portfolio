import { Masthead, Footer } from '@/components/layout';
import { Ticker } from '@/components/common';
import { Hero } from '@/features/hero';
import { About } from '@/features/about';
import { Experience } from '@/features/experience';
import { Projects } from '@/features/projects';
import { Skills } from '@/features/skills';
import { Education } from '@/features/education';
import { ResumeBand } from '@/features/resume';
import { Contact } from '@/features/contact';
import { tickerItems } from '@/data/ticker';
import { useLanguage } from '@/hooks';

/** La portada: una sola edición que se lee de arriba abajo. */
export function HomePage() {
  const { lang } = useLanguage();

  return (
    <>
      <Masthead />
      <Ticker items={tickerItems[lang]} />

      <main id="contenido">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <ResumeBand />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
