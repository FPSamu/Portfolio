import type { SkillGroup } from '@/types/content';
import type { Localized } from '@/i18n';

const languages = ['Python', 'TypeScript', 'JavaScript', 'Java', 'SQL', 'Dart', 'C', 'C#', 'Rust'];
const backend = ['React', 'Node.js', 'FastAPI', 'REST APIs', 'MongoDB', 'PostgreSQL', 'Cassandra', 'Dgraph'];
const ai = ['MCP', 'RAG', 'LLMs', 'Claude Code', 'Computer vision', 'YOLO', 'OpenCV', 'Selenium', 'Playwright'];
const mobile = ['Swift', 'Kotlin', 'Flutter', 'React Native'];
const cloud = ['AWS', 'OCI', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD', 'Git'];

export const skills: Localized<SkillGroup[]> = {
  en: [
    { label: 'Languages', items: languages },
    { label: 'Web, server and data', items: backend },
    { label: 'AI and automation', items: ai },
    { label: 'Mobile', items: mobile },
    { label: 'Cloud and DevOps', items: cloud },
  ],
  es: [
    { label: 'Lenguajes', items: languages },
    { label: 'Web, servidor y datos', items: backend },
    { label: 'IA y automatización', items: ai },
    { label: 'Móvil', items: mobile },
    { label: 'Nube y DevOps', items: cloud },
  ],
};
