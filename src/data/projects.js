/**
 * Elenco dei progetti mostrati nella cartella projects/ e in README.md.
 * Ogni progetto viene usato sia per la scheda anteprima sia per la vista codice
 * nella lingua corrispondente alla sua estensione (.js, .py, .php, .jsx).
 * Sostituisci i segnaposto '[DA COMPILARE]', screenshot e URL quando pronti.
 */
export const projects = [
  {
    slug: 'boolcomics',
    fileName: 'boolcomics.js',
    title: 'Boolcomics',
    language: 'JavaScript',
    summary: '[DA COMPILARE]',
    role: '[DA COMPILARE]',
    technologies: ['JavaScript', '[DA COMPILARE]'],
    screenshot: null,
    demoUrl: '',
    githubUrl: '',
  },
  {
    slug: 'filo',
    fileName: 'filo.py',
    title: 'Filo',
    language: 'Python',
    summary: '[DA COMPILARE]',
    role: '[DA COMPILARE]',
    technologies: ['Python', '[DA COMPILARE]'],
    screenshot: null,
    demoUrl: '',
    githubUrl: '',
  },
  {
    slug: 'il-mio-tatu',
    fileName: 'il-mio-tatu.php',
    title: 'Il mio taTU',
    language: 'PHP',
    summary: '[DA COMPILARE]',
    role: '[DA COMPILARE]',
    technologies: ['PHP', '[DA COMPILARE]'],
    screenshot: null,
    demoUrl: '',
    githubUrl: '',
  },
  {
    slug: 'portfolio',
    fileName: 'portfolio.jsx',
    title: 'Portfolio',
    language: 'React',
    summary: 'Portfolio personale ispirato al tema scuro di Visual Studio Code.',
    role: '[DA COMPILARE]',
    technologies: ['React', 'Vite', 'Tailwind CSS'],
    screenshot: null,
    demoUrl: '',
    githubUrl: '',
  },
];

// Recupera un singolo progetto tramite il suo slug (es. 'boolcomics'); null se non trovato
export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug) || null;
}
