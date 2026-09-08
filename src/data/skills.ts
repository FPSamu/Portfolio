import type { SkillGroup } from '@/types/content';
import type { Localized } from '@/i18n';

const languages = ['Python', 'TypeScript', 'JavaScript', 'Java', 'SQL', 'Dart', 'C', 'C#', 'Rust'];
const web = ['React', 'Node.js', 'FastAPI', 'HTML / CSS', 'SCRUM'];
const data = ['MongoDB', 'PostgreSQL', 'Cassandra', 'Dgraph'];
const ai = ['MCP', 'Prompt engineering', 'Selenium', 'Playwright'];
const mobile = ['Kotlin', 'Swift', 'Flutter', 'React Native'];
const cloud = ['OCI', 'Docker', 'CI/CD', 'AWS'];

export const skills: Localized<SkillGroup[]> = {
  en: [
    { label: 'Languages', items: languages },
    { label: 'Web and server', items: web },
    { label: 'Data', items: data },
    { label: 'AI and automation', items: ai },
    { label: 'Mobile', items: mobile },
    { label: 'Cloud and DevOps', items: cloud },
  ],
  es: [
    { label: 'Lenguajes', items: languages },
    { label: 'Web y servidor', items: web },
    { label: 'Datos', items: data },
    { label: 'IA y automatización', items: ai },
    { label: 'Móvil', items: mobile },
    { label: 'Nube y DevOps', items: cloud },
  ],
};
